/* PetLinkUp — Admin Dashboard & User Approval Interactions */
document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('user-search');
  const roleFilter = document.getElementById('user-role-filter');
  const statusFilter = document.getElementById('user-status-filter');
  const table = document.getElementById('users-table');

  if (table) {
    function filterRows() {
      const q = (search?.value || '').toLowerCase().trim();
      const r = (roleFilter?.value || '').trim();
      const s = (statusFilter?.value || '').trim();
      let visible = 0;
      table.querySelectorAll('tbody tr').forEach((row) => {
        const text = row.textContent.toLowerCase();
        const roleCell = row.cells[2]?.textContent.trim() || '';
        const statusCell = row.cells[3]?.textContent.trim() || '';
        const show = (!q || text.includes(q)) && (!r || roleCell === r) && (!s || statusCell === s);
        row.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      const empty = document.getElementById('users-empty');
      if (empty) empty.hidden = visible > 0;
    }
    search?.addEventListener('input', filterRows);
    roleFilter?.addEventListener('change', filterRows);
    statusFilter?.addEventListener('change', filterRows);

    table.addEventListener('click', (e) => {
      const approveBtn = e.target.closest('[data-action="approve-account"]');
      const rejectBtn = e.target.closest('[data-action="reject-account"]');
      const btn = approveBtn || rejectBtn;
      if (!btn) return;
      const row = btn.closest('tr');
      const badge = row?.querySelector('td:nth-child(4) .badge');
      if (badge) {
        if (approveBtn) {
          badge.className = 'badge badge-approved';
          badge.textContent = 'Approved';
        } else {
          badge.className = 'badge badge-rejected';
          badge.textContent = 'Rejected';
        }
      }
      if (row?.cells[4]) row.cells[4].textContent = '-';
    });
  }
});
