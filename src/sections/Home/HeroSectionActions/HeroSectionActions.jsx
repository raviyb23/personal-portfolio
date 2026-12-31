import { NavLink } from 'react-router';
import Button from '../../../components/common/Button';

function HeroSectionActions() {
    return (
        <div className="flex flex-wrap gap-6">
            <NavLink to="/contact" className="inline-flex">
                <Button as="span" variant="primary">
                    Get in Touch
                </Button>
            </NavLink>
            <NavLink to="/projects" className="inline-flex">
                <Button as="span" variant="secondary">
                    Browse Projects
                </Button>
            </NavLink>
        </div>
    );
}

export default HeroSectionActions;
