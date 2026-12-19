"use client";

import { useCallback, useEffect, useState } from "react";

import { isMobile } from "react-device-detect";

import { usePreferences } from "./LanguageThemeProvider";

import Toast from "./Toast";


export default function Popup() {

  const { t } = usePreferences();

  const [visible, setVisible] = useState(false);


  useEffect(() => {

    if (!isMobile) return;

    const storedCount = localStorage.getItem("popup");

    const count = storedCount === null ? 1 : Number(storedCount) + 1;

    localStorage.setItem("popup", String(count));

    const timer = setTimeout(() => setVisible(true), 5000);

    return () => clearTimeout(timer);

  }, []);


  const onClose = useCallback(() => setVisible(false), []);


  if (!visible) return null;


  return (

    <Toast toast={{ kind: "info", message: t.popup }} onClose={onClose} />

  );

}
