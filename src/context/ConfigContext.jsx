// src/context/ConfigContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

const ConfigContext = createContext(null);

export const ConfigProvider = ({ children }) => {
  const [config, setConfig] = useState({
    pipelines: null,
    taglists: null,
    courses: null,
    trainers: null,
    loading: true,
    error: null
  });

  useEffect(() => {
    const hydrateConfig = async () => {
      try {
        // Run lookups in parallel for fast mobile boot times
        const [pipeSnap, tagsSnap, courseSnap, trainSnap] = await Promise.all([
          getDoc(doc(db, 'config', 'pipelines')),
          getDoc(doc(db, 'config', 'taglists')),
          getDoc(doc(db, 'config', 'courses')),
          getDoc(doc(db, 'config', 'trainers'))
        ]);

        setConfig({
          pipelines: pipeSnap.exists() ? pipeSnap.data() : {},
          taglists: tagsSnap.exists() ? tagsSnap.data() : {},
          courses: courseSnap.exists() ? courseSnap.data() : {},
          trainers: trainSnap.exists() ? trainSnap.data() : {},
          loading: false,
          error: null
        });
      } catch (err) {
        console.error("Config Hydration Failed:", err);
        setConfig(prev => ({ ...prev, loading: false, error: err.message }));
      }
    };

    hydrateConfig();
  }, []);

  return (
    <ConfigContext.Provider value={config}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) throw new Error("useConfig must be wrapped in a ConfigProvider");
  return context;
};