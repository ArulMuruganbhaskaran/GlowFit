import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../../styles/SlideTabs.css";

export const SlideTabs = ({ tabs = ["Home", "Pricing", "Features", "Docs", "Blog"], activeTab, onChange }) => {
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [selected, setSelected] = useState(0);
  
  // Use controlled state if provided, otherwise internal state
  const currentIndex = activeTab !== undefined ? activeTab : selected;
  const tabsRef = useRef([]);

  useEffect(() => {
    const selectedTab = tabsRef.current[currentIndex];
    if (selectedTab) {
      const { width } = selectedTab.getBoundingClientRect();
      setPosition({
        left: selectedTab.offsetLeft,
        width,
        opacity: 1,
      });
    }
  }, [currentIndex, tabs]);

  return (
    <ul
      onMouseLeave={() => {
        const selectedTab = tabsRef.current[currentIndex];
        if (selectedTab) {
            const { width } = selectedTab.getBoundingClientRect();
            setPosition({
                left: selectedTab.offsetLeft,
                width,
                opacity: 1,
            });
        }
      }}
      className="slide-tabs-container glass"
    >
      {tabs.map((tab, i) => (
         <Tab
            key={typeof tab === 'string' ? tab : tab.id || i}
            ref={(el) => (tabsRef.current[i] = el)}
            isActive={currentIndex === i}
            setPosition={setPosition}
            onClick={() => {
              setSelected(i);
              if (onChange) onChange(i, tab);
            }}
          >
            {typeof tab === 'string' ? tab : tab.label}
        </Tab>
      ))}

      <Cursor position={position} />
    </ul>
  );
};

const Tab = React.forwardRef(({ children, setPosition, onClick, isActive }, ref) => {
  return (
    <li
      ref={ref}
      onClick={onClick}
      onMouseEnter={() => {
        if (!ref?.current) return;

        const { width } = ref.current.getBoundingClientRect();

        setPosition({
          left: ref.current.offsetLeft,
          width,
          opacity: 1,
        });
      }}
      className={`slide-tab ${isActive ? 'active' : ''}`}
    >
      {children}
    </li>
  );
});

const Cursor = ({ position }) => {
  return (
    <motion.li
      animate={position}
      className="slide-cursor"
    />
  );
};
