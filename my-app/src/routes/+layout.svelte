<script>
	import favicon from '$lib/assets/favicon.svg';
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="layout">
	<header class="header">
		<h1>iReply Laptop Manager</h1>
	</header>
	<aside class="sidebar">
		<nav>
			<ul>
				<li><a href="/dashboard">Dashboard</a></li>
				<li><a href="/borrowers">Borrowers / Students</a></li>
				<li><a href="/inventory">Laptop Inventory</a></li>
				<li><a href="/reports">Reports / History</a></li>
				<li><a href="/settings">Settings</a></li>
			</ul>
		</nav>
	</aside>
	<main class="content">
		{@render children()}
	</main>
</div>

<style>
	.layout {
		display: grid;
		grid-template-columns: 220px 1fr;
		grid-template-rows: 60px 1fr;
		grid-template-areas:
			'header header'
			'sidebar content';
		height: 100vh;
		font-family: Arial, sans-serif;
		background: #f1f5f9;
	}
	.header {
		grid-area: header;
		background: #1e293b;
		color: white;
		display: flex;
		align-items: center;
		padding: 0 20px;
		font-size: 1.3rem;
		letter-spacing: 1px;
	}
	.sidebar {
		grid-area: sidebar;
		background: #0f172a;
		color: white;
		padding: 20px 0 20px 20px;
		min-width: 180px;
	}
	.sidebar ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	.sidebar li {
		margin-bottom: 10px;
	}
	.sidebar a {
		display: block;
		color: inherit;
		text-decoration: none;
		padding: 10px 16px;
		border-radius: 6px;
		transition: background 0.2s;
		font-size: 1rem;
	}
	.sidebar a:hover {
		background: #334155;
	}
	.content {
		grid-area: content;
		padding: 30px;
		background: #f1f5f9;
		min-height: 0;
		overflow-y: auto;
	}
	@media (max-width: 768px) {
		.layout {
			grid-template-columns: 1fr;
			grid-template-rows: 60px auto 1fr;
			grid-template-areas: 'header' 'sidebar' 'content';
		}
		.sidebar {
			padding: 10px;
		}
		.sidebar ul {
			display: flex;
			flex-direction: row;
			gap: 10px;
		}
		.sidebar li {
			margin-bottom: 0;
		}
		.sidebar a {
			padding: 8px 12px;
			font-size: 0.95rem;
		}
		.content {
			padding: 16px;
		}
	}
</style>
