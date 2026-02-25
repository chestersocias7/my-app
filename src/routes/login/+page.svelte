<script>
	let username = '';
	let password = '';
	let error = '';
	let loggedIn = false;

	function handleLogin() {
		if (username === 'admin' && password === 'password') {
			loggedIn = true;
			error = '';
		} else {
			error = 'Invalid credentials';
		}
	}
</script>

<div
	class="login-wrapper"
	style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #f1f5f9;"
>
	<div class="login-card">
		<h2>Login</h2>
		{#if !loggedIn}
			<input placeholder="Username" bind:value={username} />
			<input type="password" placeholder="Password" bind:value={password} />
			<button on:click={handleLogin}>Login</button>
			{#if error}
				<div class="error">{error}</div>
			{/if}
		{:else}
			<div class="success">Welcome, admin!</div>
		{/if}
	</div>
</div>

<style>
	.login-card {
		background: #fff;
		padding: 2.5rem 2rem 2rem 2rem;
		border-radius: 12px;
		box-shadow: 0 2px 16px rgba(0, 0, 0, 0.07);
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 320px;
	}
	.login-card h2 {
		margin-bottom: 1.5rem;
		color: #1e293b;
	}
	.login-card input {
		margin-bottom: 1rem;
		padding: 0.7rem 1rem;
		border: 1px solid #e2e8f0;
		border-radius: 6px;
		font-size: 1rem;
		width: 100%;
	}
	.login-card button {
		background: #6366f1;
		color: #fff;
		border: none;
		border-radius: 6px;
		padding: 0.7rem 1.5rem;
		font-size: 1rem;
		font-weight: 500;
		cursor: pointer;
		margin-bottom: 1rem;
		transition: background 0.2s;
	}
	.login-card button:hover {
		background: #4f46e5;
	}
	.error {
		color: #ef4444;
		margin-top: 0.5rem;
	}
	.success {
		color: #22c55e;
		margin-top: 1rem;
		font-weight: 600;
	}
</style>
