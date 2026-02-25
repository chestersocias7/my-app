<script>
	import {
		borrowers,
		laptops,
		assignLaptop,
		returnLaptop,
		loadData,
		history
	} from '../../lib/data.js';
	loadData();

	function exportBorrowersCSV() {
		const header = ['Name', 'OJT ID', 'Laptop ID', 'Borrowed Date', 'Return Date', 'Status'];
		const rows = borrowers.map((b) => {
			let status = b.status;
			if (isOverdue(b.borrowedDate, b.status)) status = 'Overdue';
			return [b.name, b.id, b.laptopId, b.borrowedDate, b.returnDate, status];
		});
		const csv = [header, ...rows]
			.map((row) => row.map((cell) => '"' + (cell ?? '') + '"').join(','))
			.join('\r\n');
		const blob = new Blob([csv], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'borrowers.csv';
		a.click();
		URL.revokeObjectURL(url);
	}

	let studentName = '';
	let selectedLaptop = '';
	let showModal = false;
	let modalLaptopId = '';
	let search = '';
	let statusFilter = '';
	let showAssign = false;

	function handleAssignLaptop() {
		if (!studentName || !selectedLaptop) return;
		let borrower = borrowers.find((b) => b && b.name === studentName);
		if (!borrower) {
			const newId = 'OJT' + String(borrowers.length + 1).padStart(3, '0');
			borrower = {
				id: newId,
				name: studentName,
				laptopId: '',
				borrowedDate: '',
				returnDate: '',
				status: 'None'
			};
			borrowers.push(borrower);
		}
		assignLaptop(selectedLaptop, borrower.id);
		studentName = '';
		selectedLaptop = '';
	}

	/**
	 * @param {string} laptopId
	 */
	function openReturnModal(laptopId) {
		showModal = true;
		modalLaptopId = laptopId;
	}
	function confirmReturn() {
		returnLaptop(modalLaptopId);
		showModal = false;
		modalLaptopId = '';
	}
	function cancelReturn() {
		showModal = false;
		modalLaptopId = '';
	}
	// Overdue system: mark as overdue if borrowed > 30 days
	/**
	 * Mark as overdue if borrowed > 30 days
	 */
	function isOverdue(/** @type {string} */ borrowedDate, /** @type {string} */ status) {
		if (!borrowedDate || status !== 'Borrowed') return false;
		const borrowed = new Date(borrowedDate);
		const now = new Date();
		const diff = (now.getTime() - borrowed.getTime()) / (1000 * 60 * 60 * 24);
		return diff > 30;
	}
</script>

<div class="borrowers-header">
	<h2>Borrowers</h2>
	<button class="assign-btn" on:click={() => (showAssign = !showAssign)}>
		{showAssign ? 'Close' : 'Assign Laptop'}
	</button>
</div>
{#if showAssign}
	<div class="assign-form">
		<input placeholder="Student Name" bind:value={studentName} />
		<select bind:value={selectedLaptop}>
			<option value="">Select Laptop</option>
			{#each laptops.filter((l) => l.status === 'Available') as l}
				<option value={l.id}>{l.id} ({l.brand})</option>
			{/each}
		</select>
		<button on:click={handleAssignLaptop}>Assign</button>
	</div>
{/if}
let showAssign = false;

<h2>Search Borrowers</h2>
<input placeholder="Search by name or ID" bind:value={search} />

<h2>Students who borrowed laptops</h2>
<table>
	<thead>
		<tr>
			<th>Name</th>
			<th>OJT ID</th>
			<th>Laptop ID</th>
			<th>Borrowed Date</th>
			<th>Return Date</th>
			<th>Status</th>
			<th>Action</th>
		</tr>
	</thead>
	<tbody>
		{#each borrowers.filter((b) => b && ((b.name || '')
					.toLowerCase()
					.includes(search.toLowerCase()) || (b.id || '')
						.toLowerCase()
						.includes(search.toLowerCase()))) as b}
			{#if b}
				<tr>
					<td>{b.name}</td>
					<td>{b.id}</td>
					<td>{b.laptopId}</td>
					<td>{b.borrowedDate}</td>
					<td>{b.returnDate}</td>
					<td
						class="status-{(b.status || '').toLowerCase()} {isOverdue(b.borrowedDate, b.status)
							? 'status-overdue'
							: ''}"
					>
						{isOverdue(b.borrowedDate, b.status) ? 'Overdue' : b.status}
					</td>
					<td>
						{#if b.status === 'Borrowed'}
							<button on:click={() => openReturnModal(b.laptopId)}>Return</button>
						{/if}
					</td>
				</tr>
			{/if}
		{/each}
	</tbody>
</table>

{#if showModal}
	<div class="modal-bg">
		<div class="modal">
			<h3>Confirm Return</h3>
			<p>Are you sure you want to return this laptop?</p>
			<button on:click={confirmReturn}>Yes, Return</button>
			<button on:click={cancelReturn}>Cancel</button>
		</div>
	</div>
{/if}

<h2>History</h2>
<table>
	<thead>
		<tr>
			<th>Name</th>
			<th>OJT ID</th>
			<th>Laptop ID</th>
			<th>Borrowed Date</th>
			<th>Return Date</th>
			<th>Status</th>
		</tr>
	</thead>
	<tbody>
		{#each history as h}
			<tr>
				<td>{h?.name ?? ''}</td>
				<td>{h?.id ?? ''}</td>
				<td>{h?.laptopId ?? ''}</td>
				<td>{h?.borrowedDate ?? ''}</td>
				<td>{h?.returnDate ?? ''}</td>
				<td class="status-{(h?.status ?? '').toLowerCase()}">{h?.status ?? ''}</td>
			</tr>
		{/each}
	</tbody>
</table>

<h2>Students who borrowed laptops</h2>
<button on:click={exportBorrowersCSV} style="margin-bottom: 1rem;">Export to CSV</button>
<table>
	<thead>
		<tr>
			<th>Name</th>
			<th>OJT ID</th>
			<th>Laptop ID</th>
			<th>Borrowed Date</th>
			<th>Return Date</th>
			<th>Status</th>
			<th>Action</th>
		</tr>
	</thead>
	<tbody>
		{#each borrowers.filter((b) => {
			if (!b) return false;
			const matchesSearch = (b?.name || '')
					.toLowerCase()
					.includes(search.toLowerCase()) || (b?.id || '')
					.toLowerCase()
					.includes(search.toLowerCase());
			let effectiveStatus = b?.status ?? '';
			if (isOverdue(b?.borrowedDate ?? '', b?.status ?? '')) effectiveStatus = 'Overdue';
			const matchesStatus = !statusFilter || effectiveStatus === statusFilter;
			return matchesSearch && matchesStatus;
		}) as b}
			<tr>
				<td>{b?.name ?? ''}</td>
				<td>{b?.id ?? ''}</td>
				<td>{b?.laptopId ?? ''}</td>
				<td>{b?.borrowedDate ?? ''}</td>
				<td>{b?.returnDate ?? ''}</td>
				<td
					class="status-{(b?.status ?? '').toLowerCase()} {isOverdue(
						b?.borrowedDate ?? '',
						b?.status ?? ''
					)
						? 'status-overdue'
						: ''}"
				>
					{isOverdue(b?.borrowedDate ?? '', b?.status ?? '') ? 'Overdue' : (b?.status ?? '')}
				</td>
				<td>
					{#if b?.status === 'Borrowed'}
						<button on:click={() => openReturnModal(b.laptopId)}>Return</button>
					{/if}
				</td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	.borrowers-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}
	.assign-btn {
		background: #6366f1;
		color: #fff;
		border: none;
		border-radius: 6px;
		padding: 0.6rem 1.2rem;
		font-size: 1rem;
		font-weight: 500;
		cursor: pointer;
		transition: background 0.2s;
	}
	.assign-btn:hover {
		background: #4f46e5;
	}
	.assign-form {
		display: flex;
		gap: 1rem;
		margin-bottom: 1.5rem;
		align-items: center;
	}
	table {
		background: #fff;
		border-radius: 10px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
		width: 100%;
		border-collapse: separate;
		border-spacing: 0;
		overflow: hidden;
	}
	th,
	td {
		padding: 0.75rem 1rem;
		text-align: left;
	}
	th {
		background: #f1f5f9;
		color: #334155;
		font-weight: 600;
		border-bottom: 2px solid #e2e8f0;
	}
	tr:not(:last-child) td {
		border-bottom: 1px solid #e2e8f0;
	}
	.status-borrowed {
		color: #ef4444;
		font-weight: 600;
	}
	.status-returned {
		color: #22c55e;
		font-weight: 600;
	}
	.status-none {
		color: #64748b;
	}
	.status-overdue {
		color: #f59e42;
		font-weight: bold;
	}
	.status-borrowed {
		color: red;
	}
	.status-returned {
		color: green;
	}
	.status-none {
		color: gray;
	}
	.modal-bg {
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		background: rgba(0, 0, 0, 0.3);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.modal {
		background: white;
		padding: 2rem;
		border-radius: 8px;
	}
	.status-overdue {
		color: orange;
		font-weight: bold;
	}
</style>
