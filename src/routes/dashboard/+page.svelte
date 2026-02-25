<script>
	import { laptops, borrowers } from '../../lib/data.js';
	const total = laptops.length;
	const available = laptops.filter((l) => l.status === 'Available').length;
	const borrowed = laptops.filter((l) => l.status === 'Borrowed').length;
	/**
	 * @param {string} borrowedDate
	 * @param {string} status
	 * @returns {boolean}
	 */
	function isOverdue(borrowedDate, status) {
		if (!borrowedDate || status !== 'Borrowed') return false;
		const borrowed = new Date(borrowedDate);
		const now = new Date();
		const diff = (now.getTime() - borrowed.getTime()) / (1000 * 60 * 60 * 24);
		return diff > 30;
	}
	const overdue = borrowers.filter((b) => isOverdue(b.borrowedDate, b.status)).length;
</script>

<h2>Dashboard</h2>
<div class="stats-grid">
	<div class="stat-card total">
		<div class="stat-number">{total}</div>
		<div class="stat-label">Total Laptops</div>
	</div>
	<div class="stat-card available">
		<div class="stat-number">{available}</div>
		<div class="stat-label">Available</div>
	</div>
	<div class="stat-card borrowed">
		<div class="stat-number">{borrowed}</div>
		<div class="stat-label">Borrowed</div>
	</div>
	<div class="stat-card overdue">
		<div class="stat-number">{overdue}</div>
		<div class="stat-label">Overdue</div>
	</div>
</div>

<style>
	.stats-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 2rem;
		margin-top: 2rem;
	}
	.stat-card {
		background: #fff;
		border-radius: 12px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
		padding: 2rem 1.5rem 1.5rem 1.5rem;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		border-left: 8px solid #e5e7eb;
	}
	.stat-card.total {
		border-left-color: #6366f1;
	}
	.stat-card.available {
		border-left-color: #22c55e;
	}
	.stat-card.borrowed {
		border-left-color: #fbbf24;
	}
	.stat-card.overdue {
		border-left-color: #ef4444;
	}
	.stat-number {
		font-size: 2.5rem;
		font-weight: 700;
		margin-bottom: 0.5rem;
		color: #1e293b;
	}
	.stat-label {
		font-size: 1.1rem;
		color: #64748b;
		font-weight: 500;
	}
	@media (max-width: 900px) {
		.stats-grid {
			grid-template-columns: 1fr 1fr;
			gap: 1rem;
		}
	}
	@media (max-width: 600px) {
		.stats-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
