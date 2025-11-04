import GradeModel from './grade-model.js';
import GradeView from './grade-view.js';

class GradeController {
    constructor() {
        this.model = new GradeModel();
        this.view = new GradeView();
        this.initializeEventListeners();
        
        // Set callback delete dari view
        this.view.onDeleteClick = (gradeId) => this.handleDelete(gradeId);
    }

    // Initialize event listeners
    initializeEventListeners() {
        // Form submit
        const form = document.getElementById('gradeForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });

        // Load data button
        const btnLoadData = document.getElementById('btnLoadData');
        btnLoadData.addEventListener('click', () => {
            this.loadAllGrades();
        });

        // Form reset
        form.addEventListener('reset', () => {
            this.view.showAlert('Form telah direset', 'info');
        });
    }

    // Handle form submit
    async handleFormSubmit() {
        // Validasi form
        if (!this.view.validateForm()) {
            return;
        }

        // Ambil data dari form
        const formData = this.view.getFormData();

        // Tampilkan loading
        this.view.showLoading();

        // Simpan ke Firebase
        const result = await this.model.saveGrade(formData);

        // Sembunyikan loading
        this.view.hideLoading();

        // Tampilkan hasil
        if (result.success) {
            this.view.showAlert('Data nilai berhasil disimpan!', 'success');
            this.view.resetForm();
            // Auto reload data
            this.loadAllGrades();
        } else {
            this.view.showAlert(`Gagal menyimpan data: ${result.error}`, 'danger');
        }
    }

    // Load semua data nilai
    async loadAllGrades() {
        this.view.showLoading();

        const result = await this.model.getAllGrades();

        this.view.hideLoading();

        if (result.success) {
            this.view.renderTable(result.data);
            
            if (result.data.length > 0) {
                this.view.showAlert(`Berhasil memuat ${result.data.length} data nilai`, 'success');
            }
        } else {
            this.view.showAlert(`Gagal memuat data: ${result.error}`, 'danger');
        }
    }

    // Handle delete
    async handleDelete(gradeId) {
        // Konfirmasi delete
        const confirmed = confirm('Apakah Anda yakin ingin menghapus data ini?');
        
        if (!confirmed) {
            return;
        }

        this.view.showLoading();

        const result = await this.model.deleteGrade(gradeId);

        this.view.hideLoading();

        if (result.success) {
            this.view.showAlert('Data berhasil dihapus!', 'success');
            // Reload data
            this.loadAllGrades();
        } else {
            this.view.showAlert(`Gagal menghapus data: ${result.error}`, 'danger');
        }
    }
}

export default GradeController;