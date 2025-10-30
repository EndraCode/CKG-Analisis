// Data
const data = {
  kpi: {
    total_pendaftar: 46900000,
    total_terlayani: 43900000,
    total_selesai: 16166446,
    target_2025: 102000000,
    persentase_capaian: 43.0,
    puskesmas_aktif: 10200,
    provinsi: 38,
    kabupaten_kota: 510,
    rata_rata_harian: 340000,
    tingkat_kehadiran: 93.6
  },
  provinsi: [
    { nama: "Jawa Tengah", terlayani: 5700000, capaian_persen: 52.0, puskesmas: 875, status: "Sangat Baik" },
    { nama: "Jawa Timur", terlayani: 4200000, capaian_persen: 48.0, puskesmas: 950, status: "Sangat Baik" },
    { nama: "Jawa Barat", terlayani: 3800000, capaian_persen: 45.0, puskesmas: 1050, status: "Baik" },
    { nama: "DI Yogyakarta", terlayani: 47800, capaian_persen: 87.6, puskesmas: 121, status: "Sangat Baik" },
    { nama: "Banten", terlayani: 2800000, capaian_persen: 42.0, puskesmas: 320, status: "Baik" },
    { nama: "Sumatera Utara", terlayani: 2100000, capaian_persen: 38.0, puskesmas: 450, status: "Sedang" },
    { nama: "Sulawesi Selatan", terlayani: 1800000, capaian_persen: 35.0, puskesmas: 420, status: "Sedang" },
    { nama: "Lampung", terlayani: 1600000, capaian_persen: 33.0, puskesmas: 280, status: "Sedang" },
    { nama: "Bali", terlayani: 1400000, capaian_persen: 32.0, puskesmas: 120, status: "Sedang" },
    { nama: "Sumatera Barat", terlayani: 1300000, capaian_persen: 30.0, puskesmas: 210, status: "Sedang" },
    { nama: "Sulawesi Barat", terlayani: 85000, capaian_persen: 8.5, puskesmas: 68, status: "Rendah" },
    { nama: "Gorontalo", terlayani: 129533, capaian_persen: 10.4, puskesmas: 45, status: "Rendah" },
    { nama: "Kalimantan Utara", terlayani: 180000, capaian_persen: 12.0, puskesmas: 55, status: "Rendah" },
    { nama: "Papua Barat", terlayani: 220000, capaian_persen: 14.0, puskesmas: 85, status: "Rendah" },
    { nama: "Papua", terlayani: 250000, capaian_persen: 15.0, puskesmas: 120, status: "Rendah" }
  ],
  temuan_kesehatan: {
    bayi_baru_lahir: [
      { kondisi: "Kelainan Saluran Empedu", prevalensi: 19.3, kasus: 8500, prioritas: "Tinggi" },
      { kondisi: "Berat Lahir Rendah", prevalensi: 6.1, kasus: 2700, prioritas: "Tinggi" },
      { kondisi: "Penyakit Jantung Bawaan", prevalensi: 5.9, kasus: 2600, prioritas: "Tinggi" }
    ],
    balita_prasekolah: [
      { kondisi: "Gigi Karies", prevalensi: 31.0, kasus: 135000, prioritas: "Sangat Tinggi" },
      { kondisi: "Anemia (Usia 2 Tahun)", prevalensi: 9.2, kasus: 40000, prioritas: "Tinggi" },
      { kondisi: "Stunting", prevalensi: 5.6, kasus: 24500, prioritas: "Sangat Tinggi" }
    ],
    anak_sekolah: [
      { kondisi: "Masalah Gigi", prevalensi: 45.0, kasus: 620000, prioritas: "Sangat Tinggi" },
      { kondisi: "Gangguan Mata", prevalensi: 35.0, kasus: 483000, prioritas: "Tinggi" },
      { kondisi: "Aktivitas Fisik Kurang", prevalensi: 82.0, kasus: 1130000, prioritas: "Tinggi" }
    ],
    dewasa: [
      { kondisi: "Aktivitas Fisik Kurang", prevalensi: 95.9, kasus: 24800000, prioritas: "Sedang" },
      { kondisi: "Gigi Karies", prevalensi: 43.3, kasus: 11200000, prioritas: "Tinggi" },
      { kondisi: "Obesitas Sentral", prevalensi: 34.9, kasus: 9000000, prioritas: "Sangat Tinggi" },
      { kondisi: "Hipertensi", prevalensi: 20.0, kasus: 5200000, prioritas: "Sangat Tinggi" }
    ],
    lansia: [
      { kondisi: "Aktivitas Fisik Kurang", prevalensi: 96.6, kasus: 2900000, prioritas: "Sedang" },
      { kondisi: "Gigi Karies", prevalensi: 60.8, kasus: 1800000, prioritas: "Tinggi" },
      { kondisi: "Hipertensi", prevalensi: 40.9, kasus: 1200000, prioritas: "Sangat Tinggi" }
    ]
  },
  ckg_sekolah: [
    { jenjang: "SD", target: 25000000, terdaftar: 7600000, terlayani: 6800000, capaian: 30.4, sekolah_target: 148000, sekolah_aktif: 65000 },
    { jenjang: "SMP", target: 13000000, terdaftar: 3200000, terlayani: 2850000, capaian: 24.6, sekolah_target: 85000, sekolah_aktif: 37000 },
    { jenjang: "SMA/SMK", target: 10000000, terdaftar: 1640000, terlayani: 1480000, capaian: 16.4, sekolah_target: 40000, sekolah_aktif: 16000 },
    { jenjang: "SLB", target: 500000, terdaftar: 17810, terlayani: 15000, capaian: 3.6, sekolah_target: 3500, sekolah_aktif: 800 },
    { jenjang: "Pondok Pesantren", target: 1000000, terdaftar: 11180, terlayani: 10000, capaian: 1.1, sekolah_target: 7500, sekolah_aktif: 1200 },
    { jenjang: "Lainnya", target: 530000, terdaftar: 15000, terlayani: 13000, capaian: 2.8, sekolah_target: 1320, sekolah_aktif: 600 }
  ],
  trend_bulanan: [
    { bulan: "Februari", pendaftar: 450000, terlayani: 400000, pertumbuhan: 400000, harian: 20000 },
    { bulan: "Maret", pendaftar: 2100000, terlayani: 1850000, pertumbuhan: 1450000, harian: 62000 },
    { bulan: "April", pendaftar: 4500000, terlayani: 4000000, pertumbuhan: 2150000, harian: 95000 },
    { bulan: "Mei", pendaftar: 7800000, terlayani: 7230000, pertumbuhan: 3230000, harian: 135000 },
    { bulan: "Juni", pendaftar: 12000000, terlayani: 11200000, pertumbuhan: 3970000, harian: 175000 },
    { bulan: "Juli", pendaftar: 18500000, terlayani: 17000000, pertumbuhan: 5800000, harian: 240000 },
    { bulan: "Agustus", pendaftar: 28000000, terlayani: 26000000, pertumbuhan: 9000000, harian: 310000 },
    { bulan: "September", pendaftar: 38000000, terlayani: 36000000, pertumbuhan: 10000000, harian: 350000 },
    { bulan: "Oktober", pendaftar: 46900000, terlayani: 43900000, pertumbuhan: 7900000, harian: 340000 }
  ],
  gender: [
    { jenis: "Perempuan", jumlah: 27300000, persen: 62.2 },
    { jenis: "Laki-laki", jumlah: 16600000, persen: 37.8 }
  ],
  kategori_program: [
    { nama: "CKG Kado Ulang Tahun", peserta: 31000000, persen: 70.6, target: 60000000 },
    { nama: "CKG Sekolah", peserta: 11980000, persen: 27.3, target: 50000000 },
    { nama: "CKG Khusus (Ibu Hamil & Balita)", peserta: 1500000, persen: 3.4, target: 8000000 },
    { nama: "CKG Komunitas", peserta: 420000, persen: 1.0, target: 2000000 }
  ]
};

// Utility Functions
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function getStatusClass(status) {
  const statusMap = {
    "Sangat Baik": "sangat-baik",
    "Baik": "baik",
    "Sedang": "sedang",
    "Rendah": "rendah"
  };
  return statusMap[status] || "sedang";
}

function getPriorityColor(prioritas) {
  const colors = {
    "Sangat Tinggi": "#DC3545",
    "Tinggi": "#FFA500",
    "Sedang": "#FFC107"
  };
  return colors[prioritas] || "#6c757d";
}

// Tab Navigation
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetTab = btn.dataset.tab;
    
    // Update active tab button
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Update active content
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(targetTab).classList.add('active');
    
    // Initialize charts for the active tab
    initializeChartsForTab(targetTab);
  });
});

// Toggle Category
function toggleCategory(categoryId) {
  const content = document.getElementById(categoryId);
  const header = content.previousElementSibling;
  const icon = header.querySelector('.toggle-icon');
  
  if (content.classList.contains('show')) {
    content.classList.remove('show');
    icon.textContent = '▼';
  } else {
    content.classList.add('show');
    icon.textContent = '▲';
    
    // Initialize chart for this category
    const chartId = categoryId + 'Chart';
    if (!window.charts[chartId]) {
      initializeHealthFindings();
    }
  }
}

// Store chart instances
window.charts = {};

// Initialize Charts
function initializeChartsForTab(tab) {
  switch(tab) {
    case 'overview':
      initializeProgressChart();
      break;
    case 'provinsi':
      renderProvinsiTable();
      renderHighlights();
      break;
    case 'temuan':
      initializeHealthFindings();
      break;
    case 'sekolah':
      initializeSchoolCharts();
      break;
    case 'trend':
      initializeTrendCharts();
      break;
    case 'demografi':
      initializeDemographyCharts();
      break;
  }
}

// Progress Chart (Overview)
function initializeProgressChart() {
  const ctx = document.getElementById('progressChart');
  if (!ctx) return;
  
  if (window.charts.progressChart) {
    window.charts.progressChart.destroy();
  }
  
  window.charts.progressChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Terlayani', 'Sisa Target'],
      datasets: [{
        data: [data.kpi.total_terlayani, data.kpi.target_2025 - data.kpi.total_terlayani],
        backgroundColor: ['#28A745', '#e9ecef'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            font: { size: 14 }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.label + ': ' + formatNumber(context.parsed) + ' peserta';
            }
          }
        }
      }
    }
  });
}

// Provinsi Table
function renderProvinsiTable() {
  const tbody = document.getElementById('provinsiTableBody');
  if (!tbody) return;
  
  const sortedProvinsi = [...data.provinsi].sort((a, b) => b.capaian_persen - a.capaian_persen);
  
  tbody.innerHTML = sortedProvinsi.map((prov, index) => `
    <tr>
      <td><strong>${index + 1}</strong></td>
      <td>${prov.nama}</td>
      <td>
        <div class="bar-chart-cell">
          <span>${formatNumber(prov.terlayani)}</span>
          <div class="mini-bar" style="width: ${(prov.terlayani / 5700000) * 100}px"></div>
        </div>
      </td>
      <td><strong>${prov.capaian_persen}%</strong></td>
      <td>${formatNumber(prov.puskesmas)}</td>
      <td><span class="status-badge ${getStatusClass(prov.status)}">${prov.status}</span></td>
    </tr>
  `).join('');
}

function renderHighlights() {
  const sortedProvinsi = [...data.provinsi].sort((a, b) => b.capaian_persen - a.capaian_persen);
  
  const topPerformers = document.getElementById('topPerformers');
  if (topPerformers) {
    topPerformers.innerHTML = sortedProvinsi.slice(0, 5).map(p => 
      `<li><strong>${p.nama}</strong>: ${p.capaian_persen}% (${formatNumber(p.terlayani)})</li>`
    ).join('');
  }
  
  const lowPerformers = document.getElementById('lowPerformers');
  if (lowPerformers) {
    lowPerformers.innerHTML = sortedProvinsi.slice(-5).reverse().map(p => 
      `<li><strong>${p.nama}</strong>: ${p.capaian_persen}% (${formatNumber(p.terlayani)})</li>`
    ).join('');
  }
}

// Health Findings Charts
function initializeHealthFindings() {
  createFindingChart('bayiChart', data.temuan_kesehatan.bayi_baru_lahir);
  createFindingChart('balitaChart', data.temuan_kesehatan.balita_prasekolah);
  createFindingChart('sekolahUsiaChart', data.temuan_kesehatan.anak_sekolah);
  createFindingChart('dewasaChart', data.temuan_kesehatan.dewasa);
  createFindingChart('lansiaChart', data.temuan_kesehatan.lansia);
}

function createFindingChart(chartId, findings) {
  const ctx = document.getElementById(chartId);
  if (!ctx) return;
  
  if (window.charts[chartId]) {
    window.charts[chartId].destroy();
  }
  
  window.charts[chartId] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: findings.map(f => f.kondisi),
      datasets: [{
        label: 'Prevalensi (%)',
        data: findings.map(f => f.prevalensi),
        backgroundColor: findings.map(f => getPriorityColor(f.prioritas)),
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              const finding = findings[context.dataIndex];
              return [
                `Prevalensi: ${finding.prevalensi}%`,
                `Kasus: ${formatNumber(finding.kasus)}`,
                `Prioritas: ${finding.prioritas}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 100,
          ticks: { callback: value => value + '%' }
        }
      }
    }
  });
}

// School Charts
function initializeSchoolCharts() {
  const pieCtx = document.getElementById('sekolahPieChart');
  if (pieCtx) {
    if (window.charts.sekolahPieChart) {
      window.charts.sekolahPieChart.destroy();
    }
    
    window.charts.sekolahPieChart = new Chart(pieCtx, {
      type: 'pie',
      data: {
        labels: data.ckg_sekolah.map(s => s.jenjang),
        datasets: [{
          data: data.ckg_sekolah.map(s => s.capaian),
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: function(context) {
                const item = data.ckg_sekolah[context.dataIndex];
                return [
                  `${item.jenjang}: ${item.capaian}%`,
                  `Terlayani: ${formatNumber(item.terlayani)}`,
                  `Target: ${formatNumber(item.target)}`
                ];
              }
            }
          }
        }
      }
    });
  }
  
  const progressList = document.getElementById('sekolahProgressList');
  if (progressList) {
    progressList.innerHTML = data.ckg_sekolah.map(item => `
      <div class="progress-item">
        <div class="progress-header">
          <span>${item.jenjang}</span>
          <span>${item.capaian}%</span>
        </div>
        <div class="progress-bar-mini">
          <div class="progress-fill-mini" style="width: ${item.capaian}%">
            ${formatNumber(item.terlayani)}
          </div>
        </div>
        <div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 4px;">
          Target: ${formatNumber(item.target)} | Sekolah: ${formatNumber(item.sekolah_aktif)}/${formatNumber(item.sekolah_target)}
        </div>
      </div>
    `).join('');
  }
}

// Trend Charts
function initializeTrendCharts() {
  const lineCtx = document.getElementById('trendLineChart');
  if (lineCtx) {
    if (window.charts.trendLineChart) {
      window.charts.trendLineChart.destroy();
    }
    
    window.charts.trendLineChart = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: data.trend_bulanan.map(t => t.bulan),
        datasets: [
          {
            label: 'Pendaftar Kumulatif',
            data: data.trend_bulanan.map(t => t.pendaftar / 1000000),
            borderColor: '#0066CC',
            backgroundColor: 'rgba(0, 102, 204, 0.1)',
            fill: true,
            tension: 0.4
          },
          {
            label: 'Terlayani Kumulatif',
            data: data.trend_bulanan.map(t => t.terlayani / 1000000),
            borderColor: '#28A745',
            backgroundColor: 'rgba(40, 167, 69, 0.1)',
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              label: function(context) {
                return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + ' juta';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: value => value + ' juta' }
          }
        }
      }
    });
  }
  
  const barCtx = document.getElementById('growthBarChart');
  if (barCtx) {
    if (window.charts.growthBarChart) {
      window.charts.growthBarChart.destroy();
    }
    
    window.charts.growthBarChart = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: data.trend_bulanan.map(t => t.bulan),
        datasets: [{
          label: 'Pertumbuhan Bulanan',
          data: data.trend_bulanan.map(t => t.pertumbuhan / 1000000),
          backgroundColor: '#FFC185',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: context => formatNumber(context.parsed.y * 1000000) + ' peserta'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: value => value + ' juta' }
          }
        }
      }
    });
  }
  
  const dailyCtx = document.getElementById('dailyAvgChart');
  if (dailyCtx) {
    if (window.charts.dailyAvgChart) {
      window.charts.dailyAvgChart.destroy();
    }
    
    window.charts.dailyAvgChart = new Chart(dailyCtx, {
      type: 'line',
      data: {
        labels: data.trend_bulanan.map(t => t.bulan),
        datasets: [{
          label: 'Rata-rata Harian',
          data: data.trend_bulanan.map(t => t.harian / 1000),
          borderColor: '#5D878F',
          backgroundColor: 'rgba(93, 135, 143, 0.1)',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: context => formatNumber(context.parsed.y * 1000) + ' peserta/hari'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: value => value + 'k' }
          }
        }
      }
    });
  }
}

// Demography Charts
function initializeDemographyCharts() {
  const genderCtx = document.getElementById('genderChart');
  if (genderCtx) {
    if (window.charts.genderChart) {
      window.charts.genderChart.destroy();
    }
    
    window.charts.genderChart = new Chart(genderCtx, {
      type: 'doughnut',
      data: {
        labels: data.gender.map(g => g.jenis),
        datasets: [{
          data: data.gender.map(g => g.persen),
          backgroundColor: ['#FF6B9D', '#4A90E2']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: function(context) {
                const item = data.gender[context.dataIndex];
                return `${item.jenis}: ${item.persen}% (${formatNumber(item.jumlah)})`;
              }
            }
          }
        }
      }
    });
  }
  
  const kategoriCtx = document.getElementById('kategoriChart');
  if (kategoriCtx) {
    if (window.charts.kategoriChart) {
      window.charts.kategoriChart.destroy();
    }
    
    window.charts.kategoriChart = new Chart(kategoriCtx, {
      type: 'pie',
      data: {
        labels: data.kategori_program.map(k => k.nama),
        datasets: [{
          data: data.kategori_program.map(k => k.persen),
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: function(context) {
                const item = data.kategori_program[context.dataIndex];
                return `${item.nama}: ${item.persen}% (${formatNumber(item.peserta)})`;
              }
            }
          }
        }
      }
    });
  }
  
  const kategoriGrid = document.getElementById('kategoriGrid');
  if (kategoriGrid) {
    kategoriGrid.innerHTML = data.kategori_program.map(item => `
      <div class="category-card">
        <h4>${item.nama}</h4>
        <div class="category-stats">
          <div class="stat-row">
            <span class="stat-label">Peserta:</span>
            <span class="stat-value">${formatNumber(item.peserta)}</span>
          </div>
          <div class="stat-row">
            <span class="stat-label">Target:</span>
            <span class="stat-value">${formatNumber(item.target)}</span>
          </div>
          <div class="stat-row">
            <span class="stat-label">Persentase:</span>
            <span class="stat-value">${item.persen}%</span>
          </div>
          <div class="stat-row">
            <span class="stat-label">Capaian:</span>
            <span class="stat-value">${((item.peserta / item.target) * 100).toFixed(1)}%</span>
          </div>
        </div>
        <div class="progress-bar-mini" style="margin-top: 12px;">
          <div class="progress-fill-mini" style="width: ${(item.peserta / item.target) * 100}%"></div>
        </div>
      </div>
    `).join('');
  }
}

// Sort Provinsi
document.getElementById('sortProvinsi')?.addEventListener('change', function(e) {
  const sortBy = e.target.value;
  let sorted = [...data.provinsi];
  
  switch(sortBy) {
    case 'nama':
      sorted.sort((a, b) => a.nama.localeCompare(b.nama));
      break;
    case 'terlayani':
      sorted.sort((a, b) => b.terlayani - a.terlayani);
      break;
    case 'capaian':
      sorted.sort((a, b) => b.capaian_persen - a.capaian_persen);
      break;
    default:
      sorted.sort((a, b) => b.capaian_persen - a.capaian_persen);
  }
  
  data.provinsi = sorted;
  renderProvinsiTable();
  renderHighlights();
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  initializeProgressChart();
  renderProvinsiTable();
  renderHighlights();
});