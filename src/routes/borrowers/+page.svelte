<script>
	import { borrowers, laptops, assignLaptop, returnLaptop, loadData } from '../../lib/data.js';
	loadData();

	function handleAssign(laptopId, borrowerId) {
		assignLaptop(laptopId, borrowerId);
	}
	function handleReturn(laptopId) {
		returnLaptop(laptopId);
	}
</script>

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
		{#each borrowers as b}
			<tr>
				<td>{b.name}</td>
				<td>{b.id}</td>
				<td>{b.laptopId}</td>
				<td>{b.borrowedDate}</td>
				<td>{b.returnDate}</td>
				<td>{b.status}</td>
				<td>
					{#if b.status === 'Borrowed'}
						<button on:click={() => handleReturn(b.laptopId)}>Return</button>
					{:else}
						<select bind:value={b.laptopId}>
							<option value="">Assign Laptop</option>
							{#each laptops.filter((l) => l.status === 'Available') as l}
								<option value={l.id}>{l.id} ({l.brand})</option>
							{/each}
						</select>
						<button on:click={() => handleAssign(b.laptopId, b.id)}>Assign</button>
					{/if}
				</td>
			</tr>
		{/each}
	</tbody>
</table>
