<script>
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/stores';
	const appName = 'iReply Laptop Manager';
	const version = 'v1.0';
	const today = new Date().toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="layout">
	<aside class="sidebar">
		<div class="logo">
			<img src={favicon} alt="Logo" width="32" height="32" />
			<span>{appName}</span>
		</div>
		<nav>
			<ul>
				<li>
					<a href="/dashboard" class={$page?.url?.pathname === '/dashboard' ? 'active' : ''}
						>Dashboard</a
					>
				</li>
				<li>
					<a href="/borrowers" class={$page?.url?.pathname === '/borrowers' ? 'active' : ''}
						>Students</a
					>
				</li>
				<li>
					<a href="/inventory" class={$page?.url?.pathname === '/inventory' ? 'active' : ''}
						>Laptop Inventory</a
					>
				</li>
				<li>
					<a href="/reports" class={$page?.url?.pathname === '/reports' ? 'active' : ''}
						>Reports / History</a
					>
				</li>
				<li>
					<a href="/settings" class={$page?.url?.pathname === '/settings' ? 'active' : ''}
						>Settings</a
					>
				</li>
			</ul>
		</nav>
		<footer class="sidebar-footer">{version}</footer>
	</aside>
	<div class="main-area">
		<header class="header">
			<div class="header-title">
				<h2>Welcome</h2>
			</div>
			<div class="header-date">{today}</div>
		</header>
		<main class="content">
			<slot />
		</main>
	</div>
</div>

<style>
	.layout {
		display: flex;
		height: 100vh;
		font-family: Arial, sans-serif;
		background: #f1f5f9;
	}
	.sidebar {
		width: 220px;
		background: #0f172a;
		color: white;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		padding: 0 0 0 0;
		min-width: 180px;
		box-shadow: 2px 0 8px rgba(0, 0, 0, 0.03);
	}
	.logo {
		display: flex;
		align-items: center;
		gap: 10px;
		font-size: 1.2rem;
		font-weight: bold;
		padding: 24px 24px 16px 24px;
	}
	.sidebar nav {
		width: 100%;
	}
	.sidebar ul {
		list-style: none;
		padding: 0 0 0 0;
		margin: 0;
		width: 100%;
	}
	.sidebar li {
		margin-bottom: 2px;
	}
	.sidebar a {
		display: block;
		color: inherit;
		text-decoration: none;
		padding: 12px 28px;
		border-radius: 0 20px 20px 0;
		transition: background 0.2s;
		font-size: 1rem;
	}
	.sidebar a.active {
		background: #fbbf24;
		color: #0f172a;
		font-weight: bold;
	}
	.sidebar a:hover {
		background: #334155;
	}
	.sidebar-footer {
		margin-top: auto;
		padding: 16px 24px;
		font-size: 0.9rem;
		color: #cbd5e1;
	}
	.main-area {
		flex: 1;
		display: flex;
		flex-direction: column;
		min-width: 0;
	}
	.header {
		background: #fff;
		color: #1e293b;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 18px 32px 12px 32px;
		border-bottom: 1px solid #e2e8f0;
		min-height: 60px;
	}
	.header-title h2 {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 600;
	}
	.header-date {
		font-size: 1.1rem;
		color: #64748b;
	}
	.content {
		flex: 1;
		padding: 32px;
		background: #f1f5f9;
		min-height: 0;
		overflow-y: auto;
	}
	@media (max-width: 768px) {
		.layout {
			flex-direction: column;
		}
		.sidebar {
			width: 100%;
			flex-direction: row;
			align-items: center;
			padding: 0;
		}
		.logo {
			padding: 12px;
			font-size: 1rem;
		}
		.sidebar ul {
			display: flex;
			flex-direction: row;
			gap: 6px;
			width: auto;
		}
		.sidebar li {
			margin-bottom: 0;
		}
		.sidebar a {
			padding: 8px 12px;
			font-size: 0.95rem;
			border-radius: 8px;
		}
		.sidebar-footer {
			padding: 8px 12px;
			font-size: 0.85rem;
		}
		.main-area {
			padding: 0;
		}
		.header {
			padding: 12px 12px 8px 12px;
		}
		.content {
			padding: 12px;
		}
	}
</style>
