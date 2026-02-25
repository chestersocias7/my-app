<script>
	import { laptops } from '../lib/data.js';
	const total = laptops.length;
	const available = laptops.filter((l) => l.status === 'Available').length;
	const borrowed = laptops.filter((l) => l.status === 'Borrowed').length;
</script>

<h1>Dashboard</h1>
<div style="display: flex; gap: 2rem;">
	<div>
		<h2>Total Laptops</h2>
		<p>{total}</p>
	</div>
	<div>
		<h2>Available</h2>
		<p>{available}</p>
	</div>
	<div>
		<h2>Borrowed</h2>
		<p>{borrowed}</p>
	</div>
</div>
