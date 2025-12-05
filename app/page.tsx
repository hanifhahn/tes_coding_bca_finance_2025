"use client";
import React, { useState, ChangeEvent, FormEvent } from 'react';
import { FileText, CheckCircle, Clock, Upload, Send, Eye, User } from 'lucide-react';

type Role = 'customer' | 'marketing' | 'backoffice';
type ApplicationStatus = 'pending' | 'approved' | 'rejected' | 'disbursed';

interface Application {
  id: string;
  customer: string;
  vehicle: string;
  status: ApplicationStatus;
  amount: number;
  submittedDate: string;
}

interface CreditFormData {
  nama: string;
  nik: string;
  tanggalLahir: string;
  statusPerkawinan: string;
  dataPasangan: string;
  dealer: string;
  merkKendaraan: string;
  modelKendaraan: string;
  tipeKendaraan: string;
  warnaKendaraan: string;
  hargaKendaraan: string;
  asuransi: string;
  downPayment: string;
  lamaKredit: string;
  angsuran: string;
}

const CreditManagementSystem = () => {
  const [activeRole, setActiveRole] = useState<Role>('customer');
  const [applications, setApplications] = useState<Application[]>([
    { id: 'APP001', customer: 'John Doe', vehicle: 'Toyota Avanza', status: 'pending', amount: 150000000, submittedDate: '2024-12-01' },
    { id: 'APP002', customer: 'Jane Smith', vehicle: 'Honda Jazz', status: 'approved', amount: 200000000, submittedDate: '2024-11-28' },
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<CreditFormData>({
    nama: '',
    nik: '',
    tanggalLahir: '',
    statusPerkawinan: '',
    dataPasangan: '',
    dealer: '',
    merkKendaraan: '',
    modelKendaraan: '',
    tipeKendaraan: '',
    warnaKendaraan: '',
    hargaKendaraan: '',
    asuransi: '',
    downPayment: '',
    lamaKredit: '',
    angsuran: ''
  });

  function handleInputChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newApp: Application = {
      id: `APP${String(applications.length + 1).padStart(3, '0')}`,
      customer: formData.nama,
      vehicle: `${formData.merkKendaraan} ${formData.modelKendaraan}`,
      status: 'pending',
      amount: parseInt(formData.hargaKendaraan),
      submittedDate: new Date().toISOString().split('T')[0]
    };
    setApplications([...applications, newApp]);
    setShowForm(false);
    setFormData({
      nama: '', nik: '', tanggalLahir: '', statusPerkawinan: '', dataPasangan: '',
      dealer: '', merkKendaraan: '', modelKendaraan: '', tipeKendaraan: '',
      warnaKendaraan: '', hargaKendaraan: '', asuransi: '', downPayment: '',
      lamaKredit: '', angsuran: ''
    });
    alert('Pengajuan berhasil disubmit!');
  };

  const approveApplication = (id: string) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, status: 'approved' } : app
    ));
  };

  const rejectApplication = (id: string) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, status: 'rejected' } : app
    ));
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'disbursed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-8 h-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-800">PT. JKL Credit System</h1>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveRole('customer')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeRole === 'customer' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <User className="w-4 h-4 inline mr-2" />
                Konsumen
              </button>
              <button
                onClick={() => setActiveRole('marketing')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeRole === 'marketing' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Marketing
              </button>
              <button
                onClick={() => setActiveRole('backoffice')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeRole === 'backoffice' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Admin Backoffice
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Customer View */}
        {activeRole === 'customer' && (
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Dashboard Konsumen</h2>
              <p className="text-gray-600 mb-4">Ajukan kredit kendaraan secara online dengan mudah dan cepat</p>
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
              >
                {showForm ? 'Tutup Form' : 'Ajukan Kredit Baru'}
              </button>
            </div>

            {showForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Form Pengajuan Kredit</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                      <input
                        type="text"
                        name="nama"
                        value={formData.nama}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">NIK</label>
                      <input
                        type="text"
                        name="nik"
                        value={formData.nik}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Lahir</label>
                      <input
                        type="date"
                        name="tanggalLahir"
                        value={formData.tanggalLahir}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status Perkawinan</label>
                      <select
                        name="statusPerkawinan"
                        value={formData.statusPerkawinan}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      >
                        <option value="">Pilih Status</option>
                        <option value="belum">Belum Menikah</option>
                        <option value="menikah">Menikah</option>
                        <option value="cerai">Cerai</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Dealer</label>
                      <input
                        type="text"
                        name="dealer"
                        value={formData.dealer}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Merk Kendaraan</label>
                      <input
                        type="text"
                        name="merkKendaraan"
                        value={formData.merkKendaraan}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Model Kendaraan</label>
                      <input
                        type="text"
                        name="modelKendaraan"
                        value={formData.modelKendaraan}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tipe Kendaraan</label>
                      <input
                        type="text"
                        name="tipeKendaraan"
                        value={formData.tipeKendaraan}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Warna Kendaraan</label>
                      <input
                        type="text"
                        name="warnaKendaraan"
                        value={formData.warnaKendaraan}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Harga Kendaraan (Rp)</label>
                      <input
                        type="number"
                        name="hargaKendaraan"
                        value={formData.hargaKendaraan}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Down Payment (Rp)</label>
                      <input
                        type="number"
                        name="downPayment"
                        value={formData.downPayment}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Lama Kredit (Bulan)</label>
                      <select
                        name="lamaKredit"
                        value={formData.lamaKredit}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      >
                        <option value="">Pilih Tenor</option>
                        <option value="12">12 Bulan</option>
                        <option value="24">24 Bulan</option>
                        <option value="36">36 Bulan</option>
                        <option value="48">48 Bulan</option>
                        <option value="60">60 Bulan</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end space-x-3 mt-6">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Submit Pengajuan
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Status Pengajuan Saya</h3>
              <div className="space-y-3">
                {applications.map((app) => (
                  <div key={app.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-800">{app.id} - {app.vehicle}</p>
                        <p className="text-sm text-gray-600">Rp {app.amount.toLocaleString('id-ID')}</p>
                        <p className="text-xs text-gray-500 mt-1">Diajukan: {app.submittedDate}</p>
                      </div>
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(app.status)}`}>
                        {getStatusIcon(app.status)}
                        <span className="text-sm font-medium capitalize">{app.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Marketing View */}
        {activeRole === 'marketing' && (
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Dashboard Marketing</h2>
              <p className="text-gray-600">Review dan approve pengajuan kredit dari konsumen</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Daftar Pengajuan</h3>
              <div className="space-y-3">
                {applications.map((app) => (
                  <div key={app.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-800">{app.id} - {app.customer}</p>
                        <p className="text-sm text-gray-600">{app.vehicle}</p>
                        <p className="text-sm text-gray-600">Rp {app.amount.toLocaleString('id-ID')}</p>
                        <p className="text-xs text-gray-500 mt-1">Diajukan: {app.submittedDate}</p>
                      </div>
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(app.status)}`}>
                        {getStatusIcon(app.status)}
                        <span className="text-sm font-medium capitalize">{app.status}</span>
                      </div>
                    </div>
                    {app.status === 'pending' && (
                      <div className="flex space-x-2 mt-3">
                        <button
                          onClick={() => approveApplication(app.id)}
                          className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center justify-center"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </button>
                        <button
                          onClick={() => rejectApplication(app.id)}
                          className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                        >
                          Reject
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Backoffice View */}
        {activeRole === 'backoffice' && (
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Dashboard Admin Backoffice</h2>
              <p className="text-gray-600">Kelola dokumen dan pencairan dana</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Pengajuan Approved</h3>
              <div className="space-y-3">
                {applications.filter(app => app.status === 'approved').map((app) => (
                  <div key={app.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-800">{app.id} - {app.customer}</p>
                        <p className="text-sm text-gray-600">{app.vehicle}</p>
                        <p className="text-sm text-gray-600">Rp {app.amount.toLocaleString('id-ID')}</p>
                      </div>
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(app.status)}`}>
                        {getStatusIcon(app.status)}
                        <span className="text-sm font-medium capitalize">{app.status}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center justify-center">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Kontrak
                      </button>
                      <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition flex items-center justify-center">
                        <FileText className="w-4 h-4 mr-2" />
                        Generate PO
                      </button>
                      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center justify-center col-span-2">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Proses Pencairan
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreditManagementSystem;