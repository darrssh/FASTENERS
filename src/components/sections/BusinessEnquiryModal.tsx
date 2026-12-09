import { Modal } from '../ui/Modal';
import { BusinessEnquiryForm } from './BusinessEnquiryForm';

/** Footer entry point — the same enquiry flow without leaving the page. */
export function BusinessEnquiryModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <Modal onClose={onClose} title="Business enquiry" panelClassName="max-w-2xl">
      <p className="mb-5 text-[13px] leading-relaxed text-muted">
        For OEMs, distributors and procurement teams. Tell us what you build and the volumes you run —
        every enquiry gets a reference number and lands in our team inbox.
      </p>
      <BusinessEnquiryForm variant="modal" />
    </Modal>
  );
}
