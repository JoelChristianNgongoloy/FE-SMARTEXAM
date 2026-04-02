import { useMemo, useState } from 'react';
import Header from './components/layout/Header'; 
import Footer from "./components/layout/Footer";
import Sidebar from "./components/layout/Sidebar";
import Buttons from "./components/shared/Buttons";
import Tag from "./components/shared/Tags";
import TextInput from "./components/shared/Text_input";
import Tabs from "./components/shared/Tabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faEye, faCircleCheck, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";
import Table from './components/shared/Table';
import type { TableColumn } from './components/shared/Table';
import ProgressBar from "./components/shared/Progress_bar";
import RadioOptions from "./components/shared/Radio_options";
import Toggle_button from "./components/shared/Toggle_button";

// --- DATA DUMMY UNTUK TABEL ---
interface StudentData {
  id: number;
  name: string;
  role: string;
  avatarUrl: string;
  status: 'Active' | 'Warning';
  docName: string;
  docSize: string;
  dateStr: string;
}

function App() {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [isEmpty, setIsEmpty] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [activeTab, setActiveTab] = useState('tab1');
  const [activeVerticalTab, setActiveVerticalTab] = useState('settings');
  const [activeTabMessage, setActiveTabMessage] = useState('Tab 1 is active');
  const [testProgress, setTestProgress] = useState(65);
  const [selectedPlan, setSelectedPlan] = useState('plan-3');

  const [sortField, setSortField] = useState<string>("id");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const [isToggled, setIsToggled] = useState(false);

  // --- SETUP KOLOM TABEL ---
  const columns: TableColumn<StudentData>[] = [
    {
      key: "checkbox",
      header: <input type="checkbox" className="w-4 h-4 rounded border-white-300 text-primary-500 focus:ring-primary-500" />,
      render: () => <input type="checkbox" className="w-4 h-4 rounded border-white-300 text-primary-500 focus:ring-primary-500" />,
      width: "50px"
    },
    { key: "id", header: "No", sortable: true, render: (item) => item.id },
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (item) => (
        <div className="flex items-center gap-3">
          <img src={item.avatarUrl} alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
          <div>
            <div className="font-bold text-black-900">{item.name}</div>
            <div className="text-xs text-white-400">{item.role}</div>
          </div>
        </div>
      )
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (item) => (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
          item.status === 'Active' 
            ? 'bg-success-50 text-success-700 border-success-200' 
            : 'bg-warning-50 text-warning-700 border-warning-200'
        }`}>
          <FontAwesomeIcon icon={item.status === 'Active' ? faCircleCheck : faTriangleExclamation} /> 
          {item.status}
        </span>
      )
    },
    {
      key: "document",
      header: "Document",
      sortable: true,
      render: (item) => (
        <div>
          <div className="font-medium text-black-900">{item.docName}</div>
          <div className="text-xs text-white-400">{item.docSize}</div>
        </div>
      )
    },
    {
      key: "duration",
      header: "Duration",
      sortable: true,
      render: (item) => {
        const [date, time] = item.dateStr.split(", ");
        return (
          <div>
            <div className="text-black-700">{date},</div>
            <div className="text-black-700">{time}</div>
          </div>
        )
      }
    }
  ];

  const dummyData: StudentData[] = [
    { id: 1, name: "Pricilla Maryadi", role: "Student", avatarUrl: "https://i.pravatar.cc/150?img=47", status: "Active", docName: "Document.pdf", docSize: "7 MB", dateStr: "28 April 2022, 16:00" },
    { id: 2, name: "Kevin Ardian", role: "Student", avatarUrl: "https://i.pravatar.cc/150?img=11", status: "Warning", docName: "Formulir.pdf", docSize: "13 MB", dateStr: "28 April 2022, 16:00" },
    { id: 3, name: "Budi Santoso", role: "Student", avatarUrl: "https://i.pravatar.cc/150?img=33", status: "Active", docName: "TugasAkhir.pdf", docSize: "4 MB", dateStr: "29 April 2022, 10:00" },
  ];

  const sortedData = useMemo(() => {
    if (isEmpty) return [];

    const dataCopy = [...dummyData];

    dataCopy.sort((a, b) => {
      let aValue: any = '';
      let bValue: any = '';

      switch (sortField) {
        case 'id': aValue = a.id; bValue = b.id; break;
        case 'name': aValue = a.name.toLowerCase(); bValue = b.name.toLowerCase(); break;
        case 'status': aValue = a.status; bValue = b.status; break;
        case 'document': aValue = a.docName; bValue = b.docName; break;
        case 'duration': aValue = a.dateStr; bValue = b.dateStr; break;
        default: return 0;
      }

      if (aValue < bValue) return sortDir === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return dataCopy;
  }, [isEmpty, sortField, sortDir]);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
      
      <Sidebar/>

      <div className="flex flex-col flex-grow w-full overflow-y-auto relative">
        <Header isRegistered={isUserLoggedIn} />
        
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
            
            <div className="bg-white-00 p-8 rounded-2xl shadow-sm border border-white-100 text-center">
              <h1 className="text-3xl font-bold text-black-900 mb-4">
                Selamat datang di Smart Edu! 🚀
              </h1>
              <p className="text-white-500 mb-8 max-w-xl mx-auto">
                Ini adalah area halaman utama. Kamu bisa mengklik tombol di bawah ini untuk mensimulasikan perubahan <i>state</i> pada komponen Header di atas.
              </p>
              
              <button
                onClick={() => setIsUserLoggedIn(!isUserLoggedIn)}
                className={`px-8 py-3 rounded-xl text-white-00 font-semibold transition-all duration-300 shadow-lg ${
                  isUserLoggedIn 
                    ? 'bg-error-500 hover:bg-error-600 shadow-error-500/30' 
                    : 'bg-success-500 hover:bg-success-600 shadow-success-500/30'
                }`}
              >
                {isUserLoggedIn ? 'Simulasi Logout' : 'Simulasi Login'}
              </button>
            </div>

            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm mb-12">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-black-900 mb-2">Radio Options</h2>
                <p className="text-sm text-white-500">
                  Pilih salah satu konfigurasi di bawah ini (Mutually Exclusive).
                </p>
              </div>

              {/* Bungkus radio dalam container agar bentuknya list ke bawah memusat */}
              <div className="flex flex-col gap-4 max-w-lg mx-auto w-full">
                
                {/* Option 1: Default/Hover */}
                <RadioOptions 
                  name="plan"
                  value="plan-1"
                  disabled={true}
                  checked={selectedPlan === 'plan-1'}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  title="Standard"
                  description="Best for complex details likes hair, fur, or semi-transparent objects."
                />

                {/* Option 2: Default */}
                <RadioOptions 
                  name="plan"
                  value="plan-2"
                  checked={selectedPlan === 'plan-2'}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  title="Standard"
                  description="Best for complex details likes hair, fur, or semi-transparent objects."
                />

                {/* Option 3: Selected (Awalnya Aktif) */}
                <RadioOptions 
                  name="plan"
                  value="plan-3"
                  checked={selectedPlan === 'plan-3'}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  title="Standard"
                  description="Best for complex details likes hair, fur, or semi-transparent objects."
                />

                {/* Option 4: Error State (Simulasi Validasi Gagal) */}
                <RadioOptions 
                  name="plan"
                  value="plan-4"
                  checked={selectedPlan === 'plan-4'}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  title="Standard"
                  description="Best for complex details likes hair, fur, or semi-transparent objects."
                  isError={true} // Membuat kotak menjadi state merah/error
                />

              </div>
            </div>

            {/* --- AREA TOGGLE SWITCH --- */}
            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-black-900 mb-2">Toggle Switch</h2>
                <p className="text-sm text-white-500">
                  Komponen untuk mengaktifkan atau menonaktifkan suatu fitur.
                </p>
              </div>

              <div className="flex flex-col gap-6 max-w-lg">
                {/* Toggle Interaktif */}
                <div className="flex items-center justify-between p-4 border border-white-100 rounded-xl bg-white-50">
                  <span className="text-sm font-semibold text-black-900">Aktifkan Notifikasi Email</span>
                  <Toggle_button 
                    checked={isToggled} 
                    onChange={(e) => setIsToggled(e.target.checked)} 
                  />
                </div>

                {/* State: Off (Statis) */}
                <div className="flex gap-8 items-center">
                  <Toggle_button checked={false} readOnly label="Off State" />
                  
                  {/* State: On (Statis) */}
                  <Toggle_button checked={true} readOnly label="On State" />

                  {/* State: Disabled */}
                  <Toggle_button checked={true} disabled label="Disabled" />
                </div>
              </div>
            </div>
            {/* --- AKHIR AREA TOGGLE SWITCH --- */}

            {/* Button Playground */}
            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm">
              <h2 className="text-xl font-bold mb-4 text-black-900">Button Playground</h2>
              
              <div className="flex flex-wrap gap-4 items-center">
                <Buttons variant="primary" appearance="solid" leftIcon={<FontAwesomeIcon icon={faPlus} />}>Button</Buttons>
                <Buttons variant="primary" appearance="soft" leftIcon={<FontAwesomeIcon icon={faPlus} />}>Button</Buttons>
                <Buttons variant="primary" appearance="outline" rightIcon={<FontAwesomeIcon icon={faPlus} />}>Button</Buttons>
                <Buttons variant="primary" appearance="transparent">Button</Buttons>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                <Buttons variant="secondary" appearance="solid" leftIcon={<FontAwesomeIcon icon={faPlus} />}>Button</Buttons>
                <Buttons variant="secondary" appearance="soft">Button</Buttons>
                <Buttons variant="secondary" appearance="outline">Button</Buttons>
                <Buttons variant="secondary" appearance="transparent">Button</Buttons>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                <Buttons variant="primary" appearance="solid" disabled leftIcon={<FontAwesomeIcon icon={faPlus} />}>Button</Buttons>
                <Buttons variant="primary" appearance="outline" disabled>Button</Buttons>
              </div>
            </div>

            {/* --- AREA PROGRESS BAR --- */}
            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm">
              <h2 className="text-xl font-bold text-black-900">Progress Bar</h2>
              
              {/* Teks Pengantar Deskriptif (diambil dari gambar) */}
              <div className="bg-white-50 p-6 rounded-xl border border-white-100">
                <p className="text-sm text-blank-700 leading-relaxed max-w-2xl">
                  Progress Bar adalah indikator visual yang menunjukkan sejauh mana sebuah proses telah berjalan atau tingkat pencapaian dari suatu target tertentu. Dalam ekosistem Smart Edu, komponen ini membantu pengguna memantau kemajuan belajar dan hasil akhir secara intuitif.
                </p>
              </div>

              {/* Tampilan Statis Berdasarkan Gambar (25, 50, 75, 100%) */}
              <div className="border border-white-100 rounded-xl p-6 bg-white-50/50 space-y-5">
                <ProgressBar progress={25} />
                <ProgressBar progress={50} />
                <ProgressBar progress={75} />
                <ProgressBar progress={100} />
              </div>

              {/* Area Pengujian Interaktif */}
              <div className="flex flex-col gap-4 border border-white-100 rounded-xl p-6 bg-white-50/50">
                <h3 className="text-sm font-semibold text-black-800">Coba Sendiri:</h3>
                <div className="flex items-center gap-6">
                  {/* Slider Input */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={testProgress}
                    onChange={(e) => setTestProgress(parseInt(e.target.value, 10))}
                    className="flex-grow h-2 bg-white-100 rounded-full appearance-none cursor-pointer accent-primary-500"
                  />
                  {/* Komponen ProgressBar Interaktif */}
                  <ProgressBar progress={testProgress} label="Tentukan Persentase Kemajuan" className="flex-grow-2" />
                </div>
              </div>
            </div>
            {/* --- AKHIR AREA PROGRESS BAR --- */}

            {/* Tags Playground */}
            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm">
              <h2 className="text-xl font-bold mb-4 text-black-900">Tags Playground</h2>
              
              {/* Outline Variant */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-black-700">Outline Variant</h3>
                <div className="flex flex-wrap gap-3">
                  <Tag label="React" variant="outline" />
                  <Tag label="TypeScript" variant="outline" />
                  <Tag label="Tailwind" variant="outline" />
                  <Tag label="Removable" variant="outline" onRemove={() => alert('Tag removed!')} />
                </div>
              </div>

              {/* Soft Variant */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-black-700">Soft Variant</h3>
                <div className="flex flex-wrap gap-3">
                  <Tag label="React" variant="soft" />
                  <Tag label="TypeScript" variant="soft" />
                  <Tag label="Tailwind" variant="soft" />
                  <Tag label="Removable" variant="soft" onRemove={() => alert('Tag removed!')} />
                </div>
              </div>

              {/* Solid Variant */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-black-700">Solid Variant</h3>
                <div className="flex flex-wrap gap-3">
                  <Tag label="React" variant="solid" />
                  <Tag label="TypeScript" variant="solid" />
                  <Tag label="Tailwind" variant="solid" />
                  <Tag label="Removable" variant="solid" onRemove={() => alert('Tag removed!')} />
                </div>
              </div>

              {/* Disabled Variant */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-black-700">Disabled Variant</h3>
                <div className="flex flex-wrap gap-3">
                  <Tag label="Disabled 1" variant="disabled" />
                  <Tag label="Disabled 2" variant="disabled" />
                  <Tag label="Disabled 3" variant="disabled" />
                </div>
              </div>

              {/* With Icons */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-black-700">Tags with Icons</h3>
                <div className="flex flex-wrap gap-3">
                  <Tag label="Frontend" variant="outline" icon={<FontAwesomeIcon icon={faPlus} />} />
                  <Tag label="Backend" variant="soft" icon={<FontAwesomeIcon icon={faPlus} />} />
                  <Tag label="DevOps" variant="solid" icon={<FontAwesomeIcon icon={faPlus} />} />
                  <Tag label="Removable" variant="outline" icon={<FontAwesomeIcon icon={faPlus} />} onRemove={() => alert('Tag removed!')} />
                </div>
              </div>
            </div>

            {/* TextInput Playground */}
            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm">
              <h2 className="text-xl font-bold mb-4 text-black-900">TextInput Playground</h2>
              
              {/* Primary Variants */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextInput
                  label="Email Address"
                  type="email"
                  placeholder="your@email.com"
                  helperText="We will never share your email"
                  required
                  variant="primary"
                  appearance="outline"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <TextInput
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  helperText="Min 8 characters"
                  required
                  variant="primary"
                  appearance="solid"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* With Error State */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextInput
                  label="Username (with error)"
                  placeholder="Enter username"
                  errorMessage="Username sudah digunakan"
                  required
                  variant="primary"
                  appearance="outline"
                />

                <TextInput
                  label="Phone Number"
                  type="tel"
                  placeholder="+62 8xx xxxx xxxx"
                  helperText="Format: +62 xxx xxxx xxxx"
                  variant="secondary"
                  appearance="outline"
                />
              </div>

              {/* Secondary & Neutral Variants */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextInput
                  label="Secondary Input (solid)"
                  placeholder="Placeholder text"
                  helperText="Helper text untuk input ini"
                  variant="secondary"
                  appearance="solid"
                />

                <TextInput
                  label="Neutral Input (outline)"
                  placeholder="Placeholder text"
                  variant="neutral"
                  appearance="outline"
                />
              </div>

              {/* Disabled State */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextInput
                  label="Disabled Input"
                  placeholder="This field is disabled"
                  disabled
                  helperText="Cannot edit this field"
                />

                <TextInput
                  label="Disabled with Value"
                  placeholder="Placeholder"
                  disabled
                  value="Read-only value"
                />
              </div>
            </div>

            {/* --- AKHIR AREA PROGRESS BAR --- */}

            {/* Tabs Playground */}
            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm">
              <h2 className="text-xl font-bold mb-4 text-black-900">Tabs Playground</h2>
              
              {/* Horizontal Variant */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-black-700">Horizontal Tabs</h3>
                <Tabs
                  tabs={[
                    { label: 'Overview', key: 'tab1' },
                    { label: 'Details', key: 'tab2' },
                    { label: 'Settings', key: 'tab3' },
                  ]}
                  defaultActive="tab1"
                  variant="horizontal"
                  onChange={(key) => setActiveTab(key)}
                />
              </div>

              {/* Vertical Variant */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-black-700">Vertical Tabs</h3>
                <Tabs
                  tabs={[
                    { label: 'Profile', key: 'profile' },
                    { label: 'Settings', key: 'settings' },
                    { label: 'Notifications', key: 'notifications' },
                    { label: 'Privacy', key: 'privacy' },
                  ]}
                  defaultActive="settings"
                  variant="vertical"
                  onChange={(key) => setActiveVerticalTab(key)}
                />
              </div>

              {/* Interactive Example with Message */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-black-700">Interactive Tabs with Callback</h3>
                <Tabs
                  tabs={[
                    { label: 'Features', key: 'features' },
                    { label: 'Documentation', key: 'docs' },
                    { label: 'Community', key: 'community' },
                  ]}
                  defaultActive="features"
                  variant="horizontal"
                  onChange={(key) => {
                    const messages = {
                      features: 'Showing amazing features!',
                      docs: 'Welcome to the documentation',
                      community: 'Join our awesome community!',
                    };
                    setActiveTabMessage(messages[key as keyof typeof messages] || '');
                  }}
                />
                <p className="text-green-600 font-semibold mt-4">✓ {activeTabMessage}</p>
              </div>
            </div>

            {/* Table Playground */}
            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm mb-12">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-black-900">Table DataGrid</h2>
                <Buttons variant="primary" appearance="soft" onClick={() => setIsEmpty(!isEmpty)}>
                  Toggle Data Kosong
                </Buttons>
              </div>

              <Table<StudentData> 
                data={sortedData} 
                columns={columns}
                sortField={sortField}
                sortDirection={sortDir}
                onSortChange={(field, direction) => {
                  setSortField(field);
                  setSortDir(direction);
                }}
                actions={() => (
                  <button className="text-primary-500 hover:text-primary-700 transition-colors p-2">
                    <FontAwesomeIcon icon={faEye} />
                  </button>
                )}
              />
            </div>

          </main>

          <Footer isRegistered={isUserLoggedIn} />  
      </div>

    </div>
  );
}

export default App;