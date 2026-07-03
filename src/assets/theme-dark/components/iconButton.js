/*
 * Copyright (c) 2026 Girish. All rights reserved.
 * Licensed under the MIT License. See LICENSE file in the project root for details.
 */

/**
=========================================================
* Analytics Dashboard - v2.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/analytics-dashboard
* Copyright 2023 Girish (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// Analytics Dashboard Base Styles
import colors from "assets/theme-dark/base/colors";

const { transparent } = colors;

const iconButton = {
  styleOverrides: {
    root: {
      "&:hover": {
        backgroundColor: transparent.main,
      },
    },
  },
};

export default iconButton;
