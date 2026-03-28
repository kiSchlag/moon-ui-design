import { Modal } from "./Modal";
import { PlanCard } from "../subscription/PlanCard";

interface SubscriptionModalProps {
  open: boolean;
  onClose: () => void;
}

export function SubscriptionModal({ open, onClose }: SubscriptionModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Subscription">
      <PlanCard isSubscribed={false} />
    </Modal>
  );
}
