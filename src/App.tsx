import { useState } from "react";

import Header from "./components/header/Header";
import Stats from "./components/stats/Stats";
import Applications from "./components/applications/Applications";
import Footer from "./components/footer/Footer";
import Modal from "./components/modal/Modal";

import { Application } from "./types/types";

import "./app.css";

const applicatonsInitialData = [
  {
    id: 1,
    company: "Northwind Studio",
    position: "Front-end Engineer",
    date: "2026-08-12",
    status: "Interview",
    notes: "Second round scheduled - technical panel"
  },
  {
    id: 2,
    company: "Acme Corp",
    position: "React Developer",
    date: "2026-07-28",
    status: "Applied",
    notes: "Referral via LinkedIn contact"
  },
  {
    id: 3,
    company: "Fieldstone Labs",
    position: "UI Engineer",
    date: "2026-07-25",
    status: "Offer",
    notes: "Offer received — reviewing terms"
  },
  {
    id: 4,
    company: "Verdant Systems",
    position: "TypeScript Developer",
    date: "2026-07-19",
    status: "Rejected",
    notes: "No fit for seniority level"
  },
  {
    id: 5,
    company: "Harborview Digital",
    position: "Product Engineer",
    date: "2026-07-15",
    status: "Applied",
    notes: "Applied via careers page"
  },
  {
    id: 6,
    company: "Bramblewick Co.",
    position: "Front-End Developer",
    date: "2026-07-10",
    status: "Interview",
    notes: "Take-home assignment submitted"
  },
];

const App = () => {
  const [isModalOpened, setIsModalOpened] = useState(false);
  const [applicationsList, setApplicationData] = useState(applicatonsInitialData);
  const [applicationToEdit, setApplicationToEdit] = useState<Application | undefined>(undefined);

  const getApplicationsStats = (reqStatus: String) => {
    return applicationsList.filter(({ status }) => status === reqStatus).length;
  };

  const addApplication = (applicationData: Omit<Application, "id">) => {
    const newApplication = { ...applicationData, id: Date.now() };
    setApplicationData([...applicationsList, newApplication]);
  };

  const handleEditClick = (application: Application) => {
    setApplicationToEdit(application);
    setIsModalOpened(true);
  };

  const updateApplication = (applicationData: Omit<Application, "id">) => {
    if (!applicationToEdit) return;

    setApplicationData((prevList) => 
      prevList.map((applicationItem) => 
        applicationItem.id === applicationToEdit.id ? { ...applicationData, id: applicationToEdit.id } : applicationItem
      )
    );

    setApplicationToEdit(undefined);
  };

  const changeModalState = () => {
    setIsModalOpened(!isModalOpened);
    setApplicationToEdit(undefined);
  };

  return (
    <main className="app">
      <Header onOpen={changeModalState} />
      <Stats getStats={getApplicationsStats} />
      <Applications
        applicationsList={applicationsList}
        handleEditClick={handleEditClick}
      />
      <Footer />
      <Modal
        isOpened={isModalOpened}
        onClose={changeModalState}
        onSubmit={applicationToEdit ? updateApplication : addApplication}
        applicationToEdit={applicationToEdit}
      />
    </main>
  );
};

export default App;
