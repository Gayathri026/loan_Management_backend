const state = {
  mode: 'login',
  token: localStorage.getItem('token') || '',
  role: localStorage.getItem('role') || 'CUSTOMER'
};

const authSection = document.getElementById('authSection');
const appSection = document.getElementById('appSection');
const adminSection = document.getElementById('adminSection');
const feedback = document.getElementById('feedback');
const welcomeTitle = document.getElementById('welcomeTitle');

function decodeRole(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.role || 'CUSTOMER';
  } catch {
    return 'CUSTOMER';
  }
}

async function api(path, options = {}) {
  const headers = options.headers || {};
  if (state.token) headers.Authorization = `Bearer ${state.token}`;
  const response = await fetch(path, { ...options, headers });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with ${response.status}`);
  }
  const type = response.headers.get('content-type') || '';
  return type.includes('application/json') ? response.json() : response.text();
}

function showMessage(message) {
  feedback.textContent = message;
  feedback.classList.remove('hidden');
}

function setMode(mode) {
  state.mode = mode;
  document.getElementById('loginTab').classList.toggle('active', mode === 'login');
  document.getElementById('registerTab').classList.toggle('active', mode === 'register');
  document.getElementById('nameField').classList.toggle('hidden', mode !== 'register');
  document.getElementById('roleField').classList.toggle('hidden', mode !== 'register');
  document.getElementById('authSubmit').textContent = mode === 'login' ? 'Login' : 'Register';
}

function setAuth(token, role) {
  state.token = token;
  state.role = role;

  if (token) {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
  } else {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }

  authSection.classList.toggle('hidden', Boolean(token));
  appSection.classList.toggle('hidden', !token);
  adminSection.classList.toggle('hidden', role !== 'ADMIN');
  welcomeTitle.textContent = `Welcome (${role})`;
}

function renderMetrics(data = {}) {
  const metrics = [
    ['Total Loans', data.totalLoans || 0],
    ['Approved', data.approvedLoans || 0],
    ['Pending', data.pendingLoans || 0],
    ['Total Amount', `₹ ${data.totalLoanAmount || 0}`]
  ];

  document.getElementById('dashboardMetrics').innerHTML = metrics
    .map(([label, value]) => `<article class="metric"><span>${label}</span><strong>${value}</strong></article>`)
    .join('');
}

function renderMyLoans(loans) {
  document.getElementById('myLoansBody').innerHTML = loans
    .map((loan) => `
      <tr>
        <td>${loan.id}</td>
        <td>${loan.loanType || '-'}</td>
        <td>₹ ${loan.amount || 0}</td>
        <td>${loan.status || '-'}</td>
        <td>₹ ${loan.emi || 0}</td>
      </tr>
    `)
    .join('');
}

function renderAllLoans(loans) {
  document.getElementById('allLoansBody').innerHTML = loans
    .map((loan) => `
      <tr>
        <td>${loan.id}</td>
        <td>${loan.user?.email || '-'}</td>
        <td>${loan.loanType || '-'}</td>
        <td>₹ ${loan.amount || 0}</td>
        <td>${loan.status || '-'}</td>
        <td class="actions">
          <button onclick="approveLoan(${loan.id})">Approve</button>
          <button class="warn" onclick="rejectLoan(${loan.id})">Reject</button>
        </td>
      </tr>
    `)
    .join('');
}

function renderEmi(emis) {
  document.getElementById('emiBody').innerHTML = emis
    .map((emi) => `
      <tr>
        <td>${emi.dueDate || '-'}</td>
        <td>₹ ${emi.emiAmount || 0}</td>
        <td>${emi.status || '-'}</td>
        <td>${emi.paidDate || '-'}</td>
      </tr>
    `)
    .join('');
}

async function loadDashboard() {
  const dashboard = await api('/dashboard');
  renderMetrics(dashboard);
}

async function loadMyLoans() {
  const loans = await api('/loans/my');
  renderMyLoans(loans);
}

async function loadAllLoans() {
  const loans = await api('/loans/all');
  renderAllLoans(loans);
}

async function refreshData() {
  await loadDashboard();
  await loadMyLoans();
  if (state.role === 'ADMIN') await loadAllLoans();
}

window.approveLoan = async (loanId) => {
  try {
    await api(`/loans/approve/${loanId}`, { method: 'PUT' });
    await loadAllLoans();
    showMessage('Loan approved successfully.');
  } catch (error) {
    showMessage(error.message);
  }
};

window.rejectLoan = async (loanId) => {
  try {
    await api(`/loans/reject/${loanId}`, { method: 'PUT' });
    await loadAllLoans();
    showMessage('Loan rejected successfully.');
  } catch (error) {
    showMessage(error.message);
  }
};

document.getElementById('loginTab').addEventListener('click', () => setMode('login'));
document.getElementById('registerTab').addEventListener('click', () => setMode('register'));

document.getElementById('authForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (state.mode === 'register') {
      const payload = {
        name: document.getElementById('name').value,
        email,
        password,
        role: document.getElementById('role').value
      };
      const message = await api('/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      setMode('login');
      showMessage(message);
      return;
    }

    const result = await api('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const role = decodeRole(result.token);
    setAuth(result.token, role);
    await refreshData();
    showMessage('Login successful.');
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById('loanForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const payload = {
      loanType: document.getElementById('loanType').value,
      amount: Number(document.getElementById('amount').value),
      tenureMonths: Number(document.getElementById('tenureMonths').value),
      interestRate: Number(document.getElementById('interestRate').value)
    };

    await api('/loans/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    await loadMyLoans();
    showMessage('Loan application submitted.');
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById('loadEmiBtn').addEventListener('click', async () => {
  try {
    const loanId = document.getElementById('loanIdForEmi').value;
    const data = await api(`/loans/emi/${loanId}`);
    renderEmi(data);
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById('refreshMyLoans').addEventListener('click', () => loadMyLoans().catch((e) => showMessage(e.message)));
document.getElementById('refreshAllLoans').addEventListener('click', () => loadAllLoans().catch((e) => showMessage(e.message)));

document.getElementById('logoutBtn').addEventListener('click', () => {
  setAuth('', 'CUSTOMER');
  showMessage('Logged out.');
});

setMode('login');
setAuth(state.token, state.role);
if (state.token) {
  refreshData().catch((error) => showMessage(error.message));
}
