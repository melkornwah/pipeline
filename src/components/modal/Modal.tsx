import { useRef, useEffect } from "react";
import { useForm } from "react-hook-form";

import { ModalProps, Application } from "../../types/types";

import "./modal.css";

const Modal = ({ isOpened, onClose, onSubmit, applicationToEdit }: ModalProps) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Omit<Application, "id">>({
    defaultValues: {
      status: "Applied",
    },
  });

  const containerRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFormSubmit = (data: Omit<Application, "id">) => {
    onSubmit(data);
    reset();
    onClose();
  };

  useEffect(() => {
    reset(applicationToEdit ?? { status: "Applied" });
  }, [applicationToEdit]);

  useEffect(() => {
    if (isOpened) {
      containerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [isOpened]);

  return isOpened ? (
    <div className="modal" onClick={handleClose}>
      <div className="modal__container" ref={containerRef} onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2 className="modal__name">
            {applicationToEdit ? ("Edit ") : ("Add ")}
            application
          </h2>
          <button
            className="modal__close"
            onClick={handleClose}
            aria-label={`Close modal`}
          >
            ✕
          </button>
        </div>
        <form className="modal__form">
          <div className="modal__field">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              type="text"
              placeholder="e.g. Northwind Studio"
              {...register("company", { required: "Company is required" })}
            />
            {errors.company?.message && <span className="modal__error">{errors.company.message}</span>}
          </div>
          <div className="modal__field">
            <label htmlFor="position">Position</label>
            <input
              id="position"
              type="text"
              placeholder="e.g. Front-End Engineer"
              {...register("position", { required: "Position is required" })}
            />
            {errors.position?.message && <span className="modal__error">{errors.position.message}</span>}
          </div>
          <div className="modal__field-double">
            <div className="modal__field">
              <label htmlFor="date">Date applied</label>
              <input className="date"
                id="date"
                type="date"
                {...register("date", { required: "Date is required" })}
              />
              {errors.date?.message && <span className="modal__error">{errors.date.message}</span>}
            </div>
            <div className="modal__field">
              <label htmlFor="status">Status</label>
              <select id="status" {...register("status", { required: "Status is required" })}>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
              {errors.status?.message && <span className="modal__error">{errors.status.message}</span>}
            </div>
          </div>
          <div className="modal__field">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              placeholder="Referral, next steps, links..."
              {...register("notes", { required: "Notes are required" })}
            />
            {errors.notes?.message && <span className="modal__error">{errors.notes.message}</span>}
          </div>
        </form>
        <div className="modal__buttons">
          <button
            className="modal__cancel"
            onClick={handleClose}
            aria-label={`Close modal`}
          >
            Cancel
          </button>
          <button
            className="modal__confirm"
            onClick={handleSubmit(handleFormSubmit)}
            aria-label={`Save application`}
          >
            Save application
          </button>
        </div>
      </div>
    </div>
  ) : null;
};

export default Modal;
