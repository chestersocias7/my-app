<script>
	import { laptops, assignLaptop } from '../../lib/data.js';
	let showAdd = false;
	let newLaptopId = '';
	let newBrand = '';
	/**
	 * @param {string} laptopId
	 */
	function handleAssign(laptopId) {
		assignLaptop(laptopId, prompt('Enter borrower ID:') ?? '');
	}
	function handleAddLaptop() {
		if (!newLaptopId || !newBrand) return;
		laptops.push({ id: newLaptopId, brand: newBrand, status: 'Available' });
		newLaptopId = '';
		newBrand = '';
		showAdd = false;
	}
</script>

<div class="laptops-header">
	<h2>Laptop Inventory</h2>
	<button class="add-btn" on:click={() => (showAdd = !showAdd)}>
		{showAdd ? 'Close' : 'Add Laptop'}
	</button>
</div>
{#if showAdd}
	<div class="add-form">
		<input placeholder="Laptop ID" bind:value={newLaptopId} />
		<input placeholder="Brand" bind:value={newBrand} />
		<button on:click={handleAddLaptop}>Add</button>
	</div>
{/if}
<table>
	<thead>
		<tr>
			<th>ID</th>
			<th>Brand</th>
			<th>Status</th>
			<th>Action</th>
		</tr>
	</thead>
	<tbody>
		{#each laptops as laptop}
			<tr>
				<td>{laptop.id}</td>
				<td>{laptop.brand}</td>
				<td class="status-{laptop.status.toLowerCase()}">{laptop.status}</td>
				<td>
					<button on:click={() => handleAssign(laptop.id)} disabled={laptop.status !== 'Available'}>
						Assign
					</button>
				</td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	.laptops-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}
	.add-btn {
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
	.add-btn:hover {
		background: #4f46e5;
	}
	.add-form {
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
	.status-available {
		color: #22c55e;
		font-weight: 600;
	}
	.status-borrowed {
		color: #ef4444;
		font-weight: 600;
	}
	.status-maintenance {
		color: #f59e42;
		font-weight: 600;
	}
</style>
