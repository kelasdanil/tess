class GradeView {
    constructor() {
        this.tableBody = document.getElementById('tableBody');
        this.alertContainer = document.getElementById('alertContainer');
        this.loading = document.getElementById('loading');
    }

    // Tampilkan loading
    showLoading() {
        this.loading.classList.add('show');
    }

    // Sembunyikan loading
    hideLoading() {
        this.loading.classList.remove('show');
    }

    // Tampilkan alert
    showAlert(message, type = 'success') {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
        alertDiv.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        this.alertContainer.innerHTML = '';
        this.alertContainer.appendChild(alertDiv);

        // Auto hide setelah 5 detik
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }

    // Render tabel data nilai
    renderTable(grades) {
        if (grades.length === 0) {
            this.tableBody.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center text-muted">
                        <i class="fas fa-inbox fa-3x mb-3"></i>
                        <p>Belum ada data nilai tersimpan.</p>
                    </td>
                </tr>
            `;
            return;
        }

        // Urutkan berdasarkan timestamp (terbaru di atas)
        grades.sort((a, b) => b.timestamp - a.timestamp);

        this.tableBody.innerHTML = grades.map((grade, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${grade.nim}</td>
                <td>${grade.nama}</td>
                <td>${grade.mataKuliah}</td>
                <td><strong>${grade.nilai}</strong></td>
                <td>
                    <span class="badge badge-grade ${this.getGradeBadgeClass(grade.grade)}">
                        ${grade.grade}
                    </span>
                </td>
                <td>
                    <span class="badge ${grade.status === 'Lulus' ? 'bg-success' : 'bg-danger'}">
                        ${grade.status}
                    </span>
                </td>
                <td>
                    <button class="btn btn-sm btn-danger btn-delete" data-id="${grade.id}">
                        <i class="fas fa-trash"></i> Hapus
                    </button>
                </td>
            </tr>
        `).join('');

        // Attach event listeners untuk tombol hapus
        this.attachDeleteButtons();
    }

    // Dapatkan class badge berdasarkan grade
    getGradeBadgeClass(grade) {
        const gradeClasses = {
            'A': 'bg-success',
            'B': 'bg-info',
            'C': 'bg-warning',
            'D': 'bg-secondary',
            'E': 'bg-danger'
        };
        return gradeClasses[grade] || 'bg-secondary';
    }

    // Attach event listeners untuk tombol hapus
    attachDeleteButtons() {
        const deleteButtons = document.querySelectorAll('.btn-delete');
        deleteButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const gradeId = e.currentTarget.getAttribute('data-id');
                this.onDeleteClick(gradeId);
            });
        });
    }

    // Callback untuk delete (akan di-set dari controller)
    onDeleteClick(gradeId) {
        // Akan di-override oleh controller
    }

    // Reset form
    resetForm() {
        document.getElementById('gradeForm').reset();
    }

    // Dapatkan data dari form
    getFormData() {
        return {
            nim: document.getElementById('nim').value.trim(),
            nama: document.getElementById('nama').value.trim(),
            mataKuliah: document.getElementById('mataKuliah').value.trim(),
            nilai: parseInt(document.getElementById('nilai').value)
        };
    }

    // Validasi form
    validateForm() {
        const data = this.getFormData();
        
        if (!data.nim || !data.nama || !data.mataKuliah) {
            this.showAlert('Semua field harus diisi!', 'danger');
            return false;
        }

        if (isNaN(data.nilai) || data.nilai < 0 || data.nilai > 100) {
            this.showAlert('Nilai harus antara 0-100!', 'danger');
            return false;
        }

        return true;
    }
}

export default GradeView;