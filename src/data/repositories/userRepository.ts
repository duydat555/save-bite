import { api, ApiError, remoteOr, tokenStore } from '@/data/api/client';
import { DEMO_PASSWORD, demoUser } from '@/data/mock/users';
import type { User } from '@/types';

import { simulateLatency } from './latency';

type AuthResponse = { token: string; user: User };

export const userRepository = {
  /** Server: creates the account (throws ApiError 409 `email_taken`). Offline: any valid-looking registration succeeds. */
  register(displayName: string, email: string, password: string): Promise<User> {
    return remoteOr(
      async () => {
        const res = await api<AuthResponse>('/api/auth/register', {
          method: 'POST',
          body: { displayName, email, password },
        });
        await tokenStore.set(res.token);
        return res.user;
      },
      async () => {
        await simulateLatency();
        return { ...demoUser, id: `user-${email}`, email, displayName };
      },
    );
  },

  /** Server: real credential check (null when wrong). Offline: the demo account (or any valid-looking email) signs in. */
  signIn(email: string, password: string): Promise<User | null> {
    return remoteOr(
      async () => {
        try {
          const res = await api<AuthResponse>('/api/auth/login', {
            method: 'POST',
            body: { email, password },
          });
          await tokenStore.set(res.token);
          return res.user;
        } catch (e) {
          if (e instanceof ApiError && e.status === 401) return null;
          throw e;
        }
      },
      async () => {
        await simulateLatency();
        if (!email || !password) return null;
        if (email.toLowerCase() === demoUser.email && password !== DEMO_PASSWORD) return null;
        return email.toLowerCase() === demoUser.email
          ? demoUser
          : { ...demoUser, id: `user-${email}`, email };
      },
    );
  },
};
