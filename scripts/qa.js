const BASE = process.env.BASE_URL || 'http://localhost:3000';

const json = (obj) => JSON.stringify(obj);
const headers = { 'Content-Type': 'application/json' };

async function register(username, email, password) {
  const res = await fetch(`${BASE}/api/v1/auth/register`, {
    method: 'POST',
    headers,
    body: json({ username, email, password }),
  });
  const data = await res.json();
  return { status: res.status, data };
}

async function login(email, password) {
  const res = await fetch(`${BASE}/api/v1/auth/login`, {
    method: 'POST',
    headers,
    body: json({ email, password }),
  });
  const data = await res.json();
  return { status: res.status, data };
}

async function createSnippet(token, payload) {
  const res = await fetch(`${BASE}/api/v1/snippets`, {
    method: 'POST',
    headers: { ...headers, Authorization: `Bearer ${token}` },
    body: json(payload),
  });
  const data = await res.json();
  return { status: res.status, data };
}

async function deleteSnippet(token, id) {
  const res = await fetch(`${BASE}/api/v1/snippets/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  return { status: res.status, data };
}

(async () => {
  try {
    const aReg = await register('userA', 'a@example.com', 'Password123!');
    const bReg = await register('userB', 'b@example.com', 'Password123!');
    console.log('Register A:', aReg.status);
    console.log('Register B:', bReg.status);

    const aLogin = await login('a@example.com', 'Password123!');
    const bLogin = await login('b@example.com', 'Password123!');
    const tokenA = aLogin.data.token;
    const tokenB = bLogin.data.token;
    console.log('Login A:', aLogin.status);
    console.log('Login B:', bLogin.status);

    const created = await createSnippet(tokenA, {
      title: 'QA',
      language: 'javascript',
      code: "console.log('qa');",
      tags: ['qa'],
    });
    console.log('Create snippet (A):', created.status, created.data?.data?._id);
    const snippetId = created.data?.data?._id;

    const attack = await deleteSnippet(tokenB, snippetId);
    console.log('Delete as B:', attack.status);
    console.log('Delete body:', attack.data);
  } catch (err) {
    console.error('QA error:', err);
    process.exit(1);
  }
})();
