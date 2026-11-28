import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../constants/routes';

export function Sidebar({ onNavigate }) {
  return (
    <div className="flex flex-col h-full">
      <div>TalentPulse ATS</div>
      <nav aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.path} to={item.path} onClick={onNavigate}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;
