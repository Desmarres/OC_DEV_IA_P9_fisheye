'use client';

import Image from 'next/image';
import { useState, useRef, useEffect, useId } from 'react';
import styles from './MediaSort.module.css';

const options = [
    { value: 'popular', label: 'Popularité' },
    { value: 'date', label: 'Date' },
    { value: 'title', label: 'Titre' },
];

export default function MediaSort({ onSortChange, sortOrder = 'popular' }) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    const containerRef = useRef(null);
    const buttonRef = useRef(null);
    const optionRefs = useRef([]);

    // id unique, même si le composant est affiché plusieurs fois
    const listboxId = useId();

    // index et libellé du tri en cours (le premier par défaut)
    const selectedIndex = Math.max(
        0,
        options.findIndex(option => option.value === sortOrder)
    );
    const selectedOption = options[selectedIndex];

    const closeList = (returnFocus = true) => {
        setIsOpen(false);
        setActiveIndex(-1);
        if (returnFocus) {
            buttonRef.current?.focus();
        }
    };

    // à l'ouverture, le focus va sur le tri en cours
    const openList = () => {
        setActiveIndex(selectedIndex);
        setIsOpen(true);
    };

    const selectOption = (index) => {
        const option = options[index];
        if (!option) return;
        onSortChange?.(option.value);
        closeList();
    };

    // gestion des commandes claviers
    const handleKeyDown = (event) => {
        if (!isOpen) {
            if (['Enter', ' ', 'ArrowDown'].includes(event.key)) {
                event.preventDefault();
                openList();
            }
            return;
        }

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                setActiveIndex(prev => (prev + 1) % options.length);
                break;
            case 'ArrowUp':
                event.preventDefault();
                setActiveIndex(prev => (prev <= 0 ? options.length - 1 : prev - 1));
                break;
            case 'Enter':
            case ' ':
                event.preventDefault();
                if (activeIndex !== -1) selectOption(activeIndex);
                break;
            case 'Escape':
                event.preventDefault();
                closeList();
                break;
            case 'Home':
                event.preventDefault();
                setActiveIndex(0);
                break;
            case 'End':
                event.preventDefault();
                setActiveIndex(options.length - 1);
                break;
            case 'Tab':
                closeList(false);
                break;
            default:
                break;
        }
    };

    // focus sur l'option parcourue au clavier
    useEffect(() => {
        if (activeIndex !== -1) {
            optionRefs.current[activeIndex]?.focus();
        }
    }, [activeIndex]);

    // fermeture au clic extérieur
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                closeList(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div
            ref={containerRef}
            className={`${styles.sortContainer} ${isOpen ? styles.open : ''}`}
            onKeyDown={handleKeyDown}
        >
            <button
                ref={buttonRef}
                type="button"
                className={styles.sortButton}
                onClick={() => (isOpen ? closeList() : openList())}
                aria-label={`Trier par ${selectedOption.label}`}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={isOpen ? listboxId : undefined}
            >
                <span className={styles.sortLabel}>{selectedOption.label}</span>
                <Image
                    src={isOpen ? '/icons/ArrowUp.svg' : '/icons/ArrowDown.svg'}
                    width={28}
                    height={15}
                    alt=""
                />
            </button>

            {isOpen && (
                <ul
                    id={listboxId}
                    role="listbox"
                    aria-label="Critère de tri"
                    className={styles.sortList}
                >
                    {options.map((option, index) => (
                        <li
                            key={option.value}
                            ref={el => {
                                optionRefs.current[index] = el;
                            }}
                            role="option"
                            tabIndex={activeIndex === index ? 0 : -1}
                            aria-selected={option.value === sortOrder}
                            className={styles.sortOption}
                            onClick={() => selectOption(index)}
                        >
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}