import * as Fi from "react-icons/fi";

export default function Icon({ name, ...props }) {
  const Cmp = Fi[name] || Fi.FiBox;
  return <Cmp {...props} />;
}
