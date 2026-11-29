import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { computed, ref, type Ref } from 'vue';

// Minimal stand-in for Nuxt's useState: one shared ref per key.
let store: Record<string, Ref<unknown>>;
const useStateStub = <T>(key: string, init: () => T) => {
  if (!store[key]) store[key] = ref(init());
  return store[key] as Ref<T>;
};

let supabase: {
  rpc: ReturnType<typeof vi.fn>;
  auth: { signOut: ReturnType<typeof vi.fn> };
};

const loadUseAuth = async () => {
  vi.resetModules();
  return (await import('../../composables/useAuth')).useAuth;
};

beforeEach(() => {
  store = {};
  localStorage.clear();
  supabase = {
    rpc: vi.fn(async () => ({ data: null, error: null })),
    auth: { signOut: vi.fn(async () => ({ error: null })) },
  };
  vi.stubGlobal('useState', useStateStub);
  vi.stubGlobal('computed', computed); // auto-imported in useAuth
  vi.stubGlobal('useNuxtApp', () => ({ $supabase: supabase }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useAuth().deleteAccount', () => {
  it('deletes through delete_own_account, then forgets the session and the local 偏好設定', async () => {
    const useAuth = await loadUseAuth();
    const { user, setUser, deleteAccount } = useAuth();
    setUser({ id: 'u1', email: 'cat@example.com', name: 'cat' });
    localStorage.setItem('preferences:u1', '{}');
    localStorage.setItem('preferences', '{"guest":true}');

    expect(await deleteAccount()).toBe(true);
    expect(supabase.rpc).toHaveBeenCalledWith('delete_own_account');
    expect(supabase.auth.signOut).toHaveBeenCalledWith({ scope: 'local' });
    expect(user.value).toBeNull();
    expect(localStorage.getItem('preferences:u1')).toBeNull();
    expect(localStorage.getItem('preferences')).toBe('{"guest":true}');
  });

  it('a refused delete keeps the member signed in and reports it', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    supabase.rpc.mockResolvedValueOnce({ data: null, error: new Error('permission denied') });
    const useAuth = await loadUseAuth();
    const { user, setUser, deleteAccount, error } = useAuth();
    setUser({ id: 'u1', email: 'cat@example.com', name: 'cat' });

    expect(await deleteAccount()).toBe(false);
    expect(supabase.auth.signOut).not.toHaveBeenCalled();
    expect(user.value).toEqual(expect.objectContaining({ id: 'u1' }));
    expect(error.value).toBe('permission denied');
  });
});
