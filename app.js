import GradeController from './grade-controller.js';

// Initialize aplikasi saat DOM ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Aplikasi Input Nilai Mahasiswa dimulai...');
    
    // Inisialisasi controller
    const app = new GradeController();
    
    console.log('Aplikasi siap digunakan!');
});