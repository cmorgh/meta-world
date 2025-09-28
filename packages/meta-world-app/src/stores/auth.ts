/**
 * Authentication store for MetaWorld
 */

import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';
import type { AuthState, User, Session } from '$types/auth';

// Initial auth state
const initialState: AuthState = {
  user: null,
  session: null,
  isLoading: true,
  isAuthenticated: false
};

// Create the auth store
function createAuthStore() {
  const { subscribe, set, update } = writable<AuthState>(initialState);

  return {
    subscribe,

    // Initialize auth state from stored session
    async init() {
      if (!browser) return;

      update(state => ({ ...state, isLoading: true }));

      try {
        const token = localStorage.getItem('metaworld_token');
        if (token) {
          const response = await fetch('/api/auth/validate', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token })
          });

          if (response.ok) {
            const { user, session } = await response.json();
            set({
              user,
              session,
              isLoading: false,
              isAuthenticated: true
            });
          } else {
            localStorage.removeItem('metaworld_token');
            set({
              user: null,
              session: null,
              isLoading: false,
              isAuthenticated: false
            });
          }
        } else {
          set({
            user: null,
            session: null,
            isLoading: false,
            isAuthenticated: false
          });
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        set({
          user: null,
          session: null,
          isLoading: false,
          isAuthenticated: false
        });
      }
    },

    // Login user
    async login(email: string, password: string) {
      update(state => ({ ...state, isLoading: true }));

      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password })
        });

        if (response.ok) {
          const { user, session } = await response.json();

          if (browser) {
            localStorage.setItem('metaworld_token', session.token);
          }

          set({
            user,
            session,
            isLoading: false,
            isAuthenticated: true
          });

          return { success: true };
        } else {
          const { error } = await response.json();
          set({
            user: null,
            session: null,
            isLoading: false,
            isAuthenticated: false
          });
          return { success: false, error };
        }
      } catch (error) {
        set({
          user: null,
          session: null,
          isLoading: false,
          isAuthenticated: false
        });
        return { success: false, error: 'Network error' };
      }
    },

    // Logout user
    async logout() {
      update(state => ({ ...state, isLoading: true }));

      try {
        const token = browser ? localStorage.getItem('metaworld_token') : null;

        if (token) {
          await fetch('/api/auth/logout', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token })
          });

          if (browser) {
            localStorage.removeItem('metaworld_token');
          }
        }
      } catch (error) {
        console.error('Logout error:', error);
      }

      set({
        user: null,
        session: null,
        isLoading: false,
        isAuthenticated: false
      });
    },

    // Update user info
    updateUser(user: User) {
      update(state => ({ ...state, user }));
    }
  };
}

export const authStore = createAuthStore();

// Derived stores for convenience
export const currentUser = derived(authStore, $auth => $auth.user);
export const isAuthenticated = derived(authStore, $auth => $auth.isAuthenticated);
export const isLoading = derived(authStore, $auth => $auth.isLoading);
export const userRole = derived(authStore, $auth => $auth.user?.role);

// Permission helpers
export const canAccessAdmin = derived(authStore, $auth =>
  $auth.user?.role === 'admin' || $auth.user?.role === 'council'
);

export const canVote = derived(authStore, $auth =>
  $auth.user?.role === 'council'
);

export const canManageSubmissions = derived(authStore, $auth =>
  $auth.user?.role === 'admin' || $auth.user?.role === 'council'
);