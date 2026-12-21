import { OPERATOR_NAME } from "@/lib/site-config";
import React from "react";

const Footer = () => {
  return (
    <div>
      <p>Operated by {OPERATOR_NAME}.</p>
      <p>
        &quot;<a href="https://skfb.ly/p7VoG">PSX-Style Walkie-Talkie</a>&quot; by PSX
        Game Assets is licensed under{" "}
        <a href="http://creativecommons.org/licenses/by/4.0/">
          Creative Commons Attribution
        </a>
        .
      </p>
    </div>
  );
};

export default Footer;
