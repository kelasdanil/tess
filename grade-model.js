import { database } from './firebase-config.js';
import { ref, push, set, get, remove, update } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

class GradeModel {
    constructor() {
        this.dbRef = ref(database, 'grades');
    }

    // Hitung grade berdasarkan nilai
    calculateGrade(nilai) {
        if (nilai >= 85) return 'A';
        if (nilai >= 70) return 'B';
        if (nilai >= 60) return 'C';
        if (nilai >= 50) return 'D';
        return 'E';
    }

    // Tentukan status kelulusan
    getStatus(nilai) {
        return nilai >= 60 ? 'Lulus' : 'Tidak Lulus';
    }

    // Simpan data nilai ke Firebase
    async saveGrade(gradeData) {
        try {
            const newGradeRef = push(this.dbRef);
            const grade = this.calculateGrade(gradeData.nilai);
            const status = this.getStatus(gradeData.nilai);
            
            const dataToSave = {
                ...gradeData,
                grade: grade,
                status: status,
                timestamp: Date.now()
            };

            await set(newGradeRef, dataToSave);
            return { success: true, id: newGradeRef.key, data: dataToSave };
        } catch (error) {
            console.error("Error saving grade:", error);
            return { success: false, error: error.message };
        }
    }

    // Ambil semua data nilai
    async getAllGrades() {
        try {
            const snapshot = await get(this.dbRef);
            if (snapshot.exists()) {
                const grades = [];
                snapshot.forEach((childSnapshot) => {
                    grades.push({
                        id: childSnapshot.key,
                        ...childSnapshot.val()
                    });
                });
                return { success: true, data: grades };
            } else {
                return { success: true, data: [] };
            }
        } catch (error) {
            console.error("Error getting grades:", error);
            return { success: false, error: error.message };
        }
    }

    // Hapus data nilai
    async deleteGrade(gradeId) {
        try {
            const gradeRef = ref(database, `grades/${gradeId}`);
            await remove(gradeRef);
            return { success: true };
        } catch (error) {
            console.error("Error deleting grade:", error);
            return { success: false, error: error.message };
        }
    }

    // Update data nilai
    async updateGrade(gradeId, gradeData) {
        try {
            const gradeRef = ref(database, `grades/${gradeId}`);
            const grade = this.calculateGrade(gradeData.nilai);
            const status = this.getStatus(gradeData.nilai);
            
            const dataToUpdate = {
                ...gradeData,
                grade: grade,
                status: status,
                timestamp: Date.now()
            };

            await update(gradeRef, dataToUpdate);
            return { success: true, data: dataToUpdate };
        } catch (error) {
            console.error("Error updating grade:", error);
            return { success: false, error: error.message };
        }
    }
}

export default GradeModel;