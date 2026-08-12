import { Dispatch, SetStateAction } from "react";

export type headerProps = {
  onOpen: () => void;
}

export type statsProps = {
  getStats: (reqStatus: string) => number;
}

export type filtersProps = {
  selectedFilter: string;
  setSelectedFilter: Dispatch<SetStateAction<string>>;
}

export type Application = {
  id: number;
  company: string;
  position: string;
  date: string;
  status: string;
  notes: string;
}

export type ApplicationsProps = {
  applicationsList: Application[];
  handleEditClick: (application: Application) => void;
};

export type ModalProps = {
  isOpened: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Application, "id">) => void;
  applicationToEdit?: Application;
};

export type ApplicationItemProps = Application & {
  handleEditClick: (application: Application) => void;
}

