// Sign-in and email-alert settings. Jersey Now shares the Firebase project
// that Manx One uses (one Hammer Labs account works on both), but keeps its
// alerts in their own collections: je_alert_subscriptions and
// je_alert_unsubscribe.
import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signOut, reload, type User,
} from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { FIREBASE } from './firebase-config';
import { esc, ic } from './client';

const app = getApps()[0] ?? initializeApp(FIREBASE);
export const auth = getAuth(app);
export const db = getFirestore(app);

export function friendlyError(e: any): string {
  const c = String(e?.code || e?.message || '');
  if (/invalid-credential|wrong-password|user-not-found/.test(c)) return 'Email or password is incorrect.';
  if (/email-already-in-use/.test(c)) return 'That email already has an account. Sign in instead.';
  if (/weak-password/.test(c)) return 'Choose a password of at least 6 characters.';
  if (/invalid-email/.test(c)) return 'That email address doesn’t look right.';
  if (/too-many-requests/.test(c)) return 'Too many attempts. Please wait a few minutes.';
  if (/network/.test(c)) return 'No connection. Check your internet and try again.';
  if (/permission-denied/.test(c)) return 'That wasn’t allowed. Check your email is confirmed, then try again.';
  if (/unauthorized-domain/.test(c)) return 'Sign-in isn’t switched on for this website address yet.';
  return 'Something went wrong. Please try again.';
}

/** Shows a sign-in panel in `box` until the person is signed in with a
 *  confirmed email, then calls `ready(user)`. */
export function requireVerifiedUser(box: HTMLElement, ready: (u: User) => void, signedOut?: () => void) {
  let mode: 'in' | 'up' = 'in';
  const paintSignIn = (msg = '') => {
    box.innerHTML = `<div class="auth">
      <h3>${mode === 'in' ? 'Sign in' : 'Create an account'}</h3>
      <p class="muted small">An account keeps your alerts safe. It's a Hammer Labs account, so it also works in Manx One.</p>
      <form id="auth-form" class="stack">
        <label class="field"><span>Email</span><input class="input" type="email" name="email" autocomplete="email" required></label>
        <label class="field"><span>Password</span><input class="input" type="password" name="password" minlength="6" autocomplete="${mode === 'in' ? 'current-password' : 'new-password'}" required></label>
        ${msg ? `<p class="notice bad">${ic('error')}<span>${esc(msg)}</span></p>` : ''}
        <div class="btn-row"><button class="btn" type="submit">${mode === 'in' ? 'Sign in' : 'Create account'}</button>
        <button class="btn ghost sm" type="button" id="auth-switch">${mode === 'in' ? 'New here? Create an account' : 'Have an account? Sign in'}</button></div>
        ${mode === 'in' ? '<button class="linkish small" type="button" id="auth-reset">Forgotten your password?</button>' : ''}
      </form></div>`;
    const form = box.querySelector('#auth-form') as HTMLFormElement;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const email = String(fd.get('email')).trim();
      const pw = String(fd.get('password'));
      (form.querySelector('button[type=submit]') as HTMLButtonElement).disabled = true;
      try {
        if (mode === 'in') await signInWithEmailAndPassword(auth, email, pw);
        else {
          const cred = await createUserWithEmailAndPassword(auth, email, pw);
          await sendEmailVerification(cred.user);
        }
      } catch (err) {
        paintSignIn(friendlyError(err));
      }
    });
    box.querySelector('#auth-switch')!.addEventListener('click', () => { mode = mode === 'in' ? 'up' : 'in'; paintSignIn(); });
    box.querySelector('#auth-reset')?.addEventListener('click', async () => {
      const email = (form.querySelector('input[name=email]') as HTMLInputElement).value.trim();
      if (!email) return paintSignIn('Type your email first, then press “Forgotten your password?”.');
      try {
        await sendPasswordResetEmail(auth, email);
        paintSignIn('If that email has an account, a reset link is on its way.');
      } catch (err) {
        paintSignIn(friendlyError(err));
      }
    });
  };
  const paintVerify = (u: User, msg = '') => {
    box.innerHTML = `<div>
      <h3>Check your email</h3>
      <p>We sent a link to <strong>${esc(u.email)}</strong>. Open it to confirm your address, then come back and press the button below.</p>
      ${msg ? `<p class="notice">${ic('info')}<span>${esc(msg)}</span></p>` : ''}
      <div class="btn-row"><button class="btn" id="v-done" type="button">I've confirmed my email</button>
      <button class="btn ghost sm" id="v-resend" type="button">Send the link again</button>
      <button class="btn ghost sm" id="v-out" type="button">Sign out</button></div></div>`;
    box.querySelector('#v-done')!.addEventListener('click', async () => {
      await reload(u);
      if (auth.currentUser?.emailVerified) {
        await auth.currentUser.getIdToken(true);
        box.innerHTML = '';
        ready(auth.currentUser);
      } else paintVerify(u, 'Not confirmed yet. Check your inbox and spam folder.');
    });
    box.querySelector('#v-resend')!.addEventListener('click', async () => {
      try { await sendEmailVerification(u); paintVerify(u, 'Sent. It can take a minute to arrive.'); } catch (err) { paintVerify(u, friendlyError(err)); }
    });
    box.querySelector('#v-out')!.addEventListener('click', () => signOut(auth));
  };
  onAuthStateChanged(auth, (u) => {
    if (!u) { paintSignIn(); signedOut?.(); }
    else if (!u.emailVerified) paintVerify(u);
    else { box.innerHTML = ''; ready(u); }
  });
}

export const signOutNow = () => signOut(auth);

export async function loadAlerts(u: User): Promise<Record<string, any> | null> {
  const snap = await getDoc(doc(db, 'je_alert_subscriptions', u.uid));
  return snap.exists() ? snap.data() : null;
}

export async function saveAlerts(u: User, data: { enabled: boolean; jobs: any; property: any; events: any }) {
  // A fresh token, so a just-confirmed email counts as confirmed.
  await u.getIdToken(true);
  await setDoc(
    doc(db, 'je_alert_subscriptions', u.uid),
    { email: u.email, enabled: data.enabled, jobs: data.jobs, property: data.property, events: data.events, source: 'web', updatedAt: serverTimestamp() },
    { merge: true },
  );
}

/*icons*/ ['error', 'info'];
