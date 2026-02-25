// Dummy data and helper functions

export const laptops = [
    { id: 'LAP001', brand: 'Dell', status: 'Available' },
    { id: 'LAP002', brand: 'HP', status: 'Available' },
    { id: 'LAP003', brand: 'Lenovo', status: 'Borrowed', borrowerId: 'OJT001' },
];

export const borrowers = [
    { id: 'OJT001', name: 'Alice', laptopId: 'LAP003', borrowedDate: '2026-02-20', returnDate: '', status: 'Borrowed' },
    { id: 'OJT002', name: 'Bob', laptopId: '', borrowedDate: '', returnDate: '', status: 'None' },
];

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
        }
        saveData();
        return true;
    }
    return false;
}

export function saveData() {
    localStorage.setItem('laptops', JSON.stringify(laptops));
    localStorage.setItem('borrowers', JSON.stringify(borrowers));
}

export function loadData() {
    const l = localStorage.getItem('laptops');
    const b = localStorage.getItem('borrowers');
    if (l) {
        const arr = JSON.parse(l);
        laptops.length = 0;
        laptops.push(...arr);
    }
    if (b) {
        const arr = JSON.parse(b);
        borrowers.length = 0;
        borrowers.push(...arr);
    }
}
