
/**
 * @typedef {{ id: string, brand: string, status: string, borrowerId?: string }} Laptop
 * @typedef {{ id: string, name: string, laptopId: string, borrowedDate: string, returnDate: string, status: string }} Borrower
 */

/** @type {Laptop[]} */
export const laptops = [];
/** @type {Borrower[]} */
export const borrowers = [];
/** @type {Borrower[]} */
export const history = [];

/** @type {Laptop[]} */
const defaultLaptops = [
    { id: 'LAP001', brand: 'Dell', status: 'Available' },
    { id: 'LAP002', brand: 'HP', status: 'Available' },
    { id: 'LAP003', brand: 'Lenovo', status: 'Borrowed', borrowerId: 'OJT001' },
];
/** @type {Borrower[]} */
const defaultBorrowers = [
    { id: 'OJT001', name: 'Alice', laptopId: 'LAP003', borrowedDate: '2026-02-20', returnDate: '', status: 'Borrowed' },
    { id: 'OJT002', name: 'Bob', laptopId: '', borrowedDate: '', returnDate: '', status: 'None' },
];
/** @type {Borrower[]} */
const defaultHistory = [];


function isBrowser() {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

export function saveData() {
    if (!isBrowser()) return;
    localStorage.setItem('laptops', JSON.stringify(laptops));
    localStorage.setItem('borrowers', JSON.stringify(borrowers));
    localStorage.setItem('history', JSON.stringify(history));
}

export function loadData() {
    if (!isBrowser()) return;
    const l = localStorage.getItem('laptops');
    const b = localStorage.getItem('borrowers');
    const h = localStorage.getItem('history');
    if (l) {
        laptops.length = 0;
        laptops.push(...JSON.parse(l));
    }
    if (b) {
        borrowers.length = 0;
        borrowers.push(...JSON.parse(b));
    }
    if (h) {
        history.length = 0;
        history.push(...JSON.parse(h));
    }
}

function initializeData() {
    if (!isBrowser()) {
        laptops.push(...defaultLaptops);
        borrowers.push(...defaultBorrowers);
        history.push(...defaultHistory);
        return;
    }
    const l = localStorage.getItem('laptops');
    const b = localStorage.getItem('borrowers');
    const h = localStorage.getItem('history');
    if (l) {
        laptops.push(...JSON.parse(l));
    } else {
        laptops.push(...defaultLaptops);
    }
    if (b) {
        borrowers.push(...JSON.parse(b));
    } else {
        borrowers.push(...defaultBorrowers);
    }
    if (h) {
        history.push(...JSON.parse(h));
    } else {
        history.push(...defaultHistory);
    }
}
initializeData();

/**
 * @param {string} laptopId
 * @param {string} borrowerId
 */
export function assignLaptop(laptopId, borrowerId) {
    const laptop = laptops.find(l => l.id === laptopId);
    const borrower = borrowers.find(b => b.id === borrowerId);
    if (laptop && borrower && laptop.status === 'Available') {
        laptop.status = 'Borrowed';
        laptop.borrowerId = borrowerId;
        borrower.laptopId = laptopId;
        borrower.borrowedDate = new Date().toISOString().split('T')[0];
        borrower.status = 'Borrowed';
        saveData();
        return true;
    }
    return false;
}

/**
 * @param {string} laptopId
 */
export function returnLaptop(laptopId) {
    const laptop = laptops.find(l => l.id === laptopId);
    if (laptop && laptop.status === 'Borrowed') {
        const borrower = borrowers.find(b => b.laptopId === laptopId);
        laptop.status = 'Available';
        delete laptop.borrowerId;
        if (borrower) {
            borrower.returnDate = new Date().toISOString().split('T')[0];
            borrower.status = 'Returned';
            borrower.laptopId = '';
            // Move to history
            history.push({ ...borrower });
        }
        saveData();
        return true;
    }
    return false;
}

