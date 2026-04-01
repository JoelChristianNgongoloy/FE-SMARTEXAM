import { useState } from 'react';
import Header from './components/layout/Header'; 
import Footer from "./components/layout/Footer";
import Sidebar from "./components/layout/Sidebar";
import Buttons from "./components/shared/Buttons";
import DatePicker from './components/shared/Date_picker';
// Import Checkbox yang baru dibuat
import Checkbox from './components/shared/Check_box';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faEye, faCircleCheck, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";
import Table from './components/shared/Table';
import type { TableColumn } from './components/shared/Table';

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
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date(2026, 2, 1));

  // --- STATE UNTUK CHECKBOX ---
  const [check1, setCheck1] = useState(false);
  const [check2, setCheck2] = useState(true);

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

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
      <Sidebar/>

      <div className="flex flex-col flex-grow w-full overflow-y-auto relative">
        <Header isRegistered={isUserLoggedIn} />
        
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
            
            <div className="bg-white-00 p-8 rounded-2xl shadow-sm border border-white-100 text-center">
              <h1 className="text-3xl font-bold text-black-900 mb-4">Selamat datang di Smart Edu! 🚀</h1>
              <button
                onClick={() => setIsUserLoggedIn(!isUserLoggedIn)}
                className={`px-8 py-3 rounded-xl text-white-00 font-semibold transition-all duration-300 shadow-lg ${
                  isUserLoggedIn ? 'bg-error-500 hover:bg-error-600 shadow-error-500/30' : 'bg-success-500 hover:bg-success-600 shadow-success-500/30'
                }`}
              >
                {isUserLoggedIn ? 'Simulasi Logout' : 'Simulasi Login'}
              </button>
            </div>

            {/* Grid for Components Playground */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              
              {/* DATE PICKER PREVIEW */}
              <div className="flex flex-col gap-6 p-8 bg-white-00 rounded-2xl border border-white-100 shadow-sm items-center">
                <div className="w-full">
                  <h2 className="text-xl font-bold mb-2 text-black-900">DatePicker Preview</h2>
                  <p className="text-sm text-white-400 mb-6">Selected: {selectedDate ? selectedDate.toLocaleDateString() : 'None'}</p>
                </div>
                <DatePicker selectedDate={selectedDate} onSelect={(date) => setSelectedDate(date)} />
              </div>

              {/* CHECKBOX PREVIEW */}
              <div className="flex flex-col gap-6 p-8 bg-white-00 rounded-2xl border border-white-100 shadow-sm">
                <h2 className="text-xl font-bold text-black-900 mb-4">Checkbox Showcase</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Bagian Default/Checked */}
                  <div className="flex flex-col gap-4">
                    <h3 className="text-xs font-bold text-white-400 uppercase tracking-widest">Interactive</h3>
                    <Checkbox 
                      label="Label + Helper text" 
                      helperText="Helper text description" 
                      shape='md'
                      checked={check1} 
                      onChange={() => setCheck1(!check1)} 
                    />
                    <Checkbox 
                      label="Label Only" 
                      checked={check2} 
                      shape='sm'
                      onChange={() => setCheck2(!check2)} 
                    />
                    <Checkbox 
                      checked={check1} 
                      shape='full'
                      onChange={() => setCheck1(!check1)} 
                    />
                  </div>

                  {/* Bagian Disabled/Variants */}
                  <div className="flex flex-col gap-4">
                    <h3 className="text-xs font-bold text-white-400 uppercase tracking-widest">States & Variants</h3>
                    <Checkbox 
                      label="Disabled State" 
                      helperText="You cannot click this" 
                      disabled 
                    />
                    <Checkbox 
                      label="Disabled State" 
                      helperText="You cannot click this" 
                      disabled 
                      checked
                    />
                    <Checkbox 
                      label="Label Position Left" 
                      labelPosition="left"
                      checked={true} 
                      readOnly
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* BUTTON PLAYGROUND */}
            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm">
              <h2 className="text-xl font-bold mb-4 text-black-900">Button Playground</h2>
              <div className="flex flex-wrap gap-4 items-center">
                <Buttons variant="primary" appearance="solid" leftIcon={<FontAwesomeIcon icon={faPlus} />}>Primary Solid</Buttons>
                <Buttons variant="secondary" appearance="soft">Secondary Soft</Buttons>
                <Buttons variant="neutral" appearance="outline">Neutral Outline</Buttons>
              </div>
            </div>

            {/* TABLE SECTION */}
            <div className="flex flex-col gap-6 p-8 bg-white-00 mt-8 rounded-2xl border border-white-100 shadow-sm mb-12">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-black-900">Table DataGrid</h2>
                <Buttons variant="primary" appearance="soft" onClick={() => setIsEmpty(!isEmpty)}>Toggle Data Kosong</Buttons>
              </div>
              <Table<StudentData> 
                data={isEmpty ? [] : dummyData}
                columns={columns}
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