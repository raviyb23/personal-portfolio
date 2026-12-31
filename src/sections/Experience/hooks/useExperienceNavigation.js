import { useState } from 'react';

/**
 * Owns the Experience selection state and keeps navigation behavior in one place.
 */
export function useExperienceNavigation(items) {
    const [selectedId, setSelectedId] = useState(items[0]?.id);

    const activeIndex = items.findIndex((item) => item.id === selectedId);
    const activeItem = activeIndex >= 0 ? items[activeIndex] : undefined;

    const selectItem = (id) => {
        if (items.some((item) => item.id === id)) {
            setSelectedId(id);
        }
    };

    const navigate = (direction) => {
        if (items.length === 0 || activeIndex < 0) {
            return;
        }

        const nextIndex = (activeIndex + direction + items.length) % items.length;
        setSelectedId(items[nextIndex].id);
    };

    return {
        activeIndex,
        activeItem,
        navigate,
        selectedId,
        selectItem,
    };
}
