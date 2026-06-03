module.exports = [
"[project]/components/BezelDatePicker.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BezelDatePicker",
    ()=>BezelDatePicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
];
function daysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}
function BezelDatePicker({ minYear, maxYear, month, day, year, onChange, computedAge }) {
    const safeYear = year ?? maxYear;
    const maxDay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>daysInMonth(safeYear, month), [
        safeYear,
        month
    ]);
    const safeDay = Math.min(day, maxDay);
    const yearNormalized = (safeYear - minYear) / (maxYear - minYear);
    const angle = Math.max(0, Math.min(1, yearNormalized)) * 180;
    const setMonth = (m)=>{
        const d = daysInMonth(safeYear, m);
        onChange({
            month: m,
            day: Math.min(safeDay, d),
            year: safeYear
        });
    };
    const setDay = (d)=>{
        onChange({
            month,
            day: d,
            year: safeYear
        });
    };
    const setYear = (y)=>{
        const d = daysInMonth(y, month);
        onChange({
            month,
            day: Math.min(safeDay, d),
            year: y
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-base font-extrabold text-slate-900",
                children: [
                    "Choose your date of birth",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ml-2 text-sm font-bold text-slate-600",
                        children: computedAge != null ? `~${computedAge} yrs` : ""
                    }, void 0, false, {
                        fileName: "[project]/components/BezelDatePicker.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/BezelDatePicker.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mx-auto w-full max-w-[330px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 200 120",
                        className: "w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                    id: "bezelGradMain",
                                    x1: "0",
                                    y1: "0",
                                    x2: "1",
                                    y2: "0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                            offset: "0%",
                                            stopColor: "#FB923C"
                                        }, void 0, false, {
                                            fileName: "[project]/components/BezelDatePicker.tsx",
                                            lineNumber: 67,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                            offset: "50%",
                                            stopColor: "#FB7185"
                                        }, void 0, false, {
                                            fileName: "[project]/components/BezelDatePicker.tsx",
                                            lineNumber: 68,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                            offset: "100%",
                                            stopColor: "#A855F7"
                                        }, void 0, false, {
                                            fileName: "[project]/components/BezelDatePicker.tsx",
                                            lineNumber: 69,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/BezelDatePicker.tsx",
                                    lineNumber: 66,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/BezelDatePicker.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M 20 120 A 80 80 0 0 1 180 120",
                                fill: "none",
                                stroke: "url(#bezelGradMain)",
                                strokeWidth: "10",
                                strokeLinecap: "round",
                                opacity: "0.85"
                            }, void 0, false, {
                                fileName: "[project]/components/BezelDatePicker.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                transform: `rotate(${angle} 100 120)`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "100",
                                        y1: "120",
                                        x2: "20",
                                        y2: "120",
                                        stroke: "url(#bezelGradMain)",
                                        strokeWidth: "6",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/components/BezelDatePicker.tsx",
                                        lineNumber: 83,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "20",
                                        cy: "120",
                                        r: "10",
                                        fill: "#ffffff",
                                        fillOpacity: "0.92"
                                    }, void 0, false, {
                                        fileName: "[project]/components/BezelDatePicker.tsx",
                                        lineNumber: 92,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/BezelDatePicker.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/BezelDatePicker.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        "aria-label": "Birth year",
                        type: "range",
                        min: minYear,
                        max: maxYear,
                        step: 1,
                        value: safeYear,
                        onChange: (e)=>setYear(parseInt(e.target.value, 10)),
                        className: "absolute inset-0 h-[70%] w-full cursor-pointer opacity-0"
                    }, void 0, false, {
                        fileName: "[project]/components/BezelDatePicker.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl bg-white px-3 py-2.5 shadow-lg ring-1 ring-black/5",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-3 gap-2 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs font-bold text-slate-500",
                                                children: "Month"
                                            }, void 0, false, {
                                                fileName: "[project]/components/BezelDatePicker.tsx",
                                                lineNumber: 111,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-sm font-extrabold text-slate-900",
                                                children: MONTHS[month - 1]
                                            }, void 0, false, {
                                                fileName: "[project]/components/BezelDatePicker.tsx",
                                                lineNumber: 112,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/BezelDatePicker.tsx",
                                        lineNumber: 110,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs font-bold text-slate-500",
                                                children: "Date"
                                            }, void 0, false, {
                                                fileName: "[project]/components/BezelDatePicker.tsx",
                                                lineNumber: 115,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-sm font-extrabold text-slate-900",
                                                children: safeDay
                                            }, void 0, false, {
                                                fileName: "[project]/components/BezelDatePicker.tsx",
                                                lineNumber: 116,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/BezelDatePicker.tsx",
                                        lineNumber: 114,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs font-bold text-slate-500",
                                                children: "Year"
                                            }, void 0, false, {
                                                fileName: "[project]/components/BezelDatePicker.tsx",
                                                lineNumber: 119,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-sm font-extrabold text-slate-900",
                                                children: safeYear
                                            }, void 0, false, {
                                                fileName: "[project]/components/BezelDatePicker.tsx",
                                                lineNumber: 120,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/BezelDatePicker.tsx",
                                        lineNumber: 118,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/BezelDatePicker.tsx",
                                lineNumber: 109,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/BezelDatePicker.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/BezelDatePicker.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/BezelDatePicker.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto grid max-w-[330px] grid-cols-2 gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "mb-1 block text-xs font-bold text-slate-600",
                                children: "Month"
                            }, void 0, false, {
                                fileName: "[project]/components/BezelDatePicker.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "range",
                                min: 1,
                                max: 12,
                                step: 1,
                                value: month,
                                onChange: (e)=>setMonth(parseInt(e.target.value, 10)),
                                className: "w-full accent-orange-500"
                            }, void 0, false, {
                                fileName: "[project]/components/BezelDatePicker.tsx",
                                lineNumber: 130,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/BezelDatePicker.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "mb-1 block text-xs font-bold text-slate-600",
                                children: "Date"
                            }, void 0, false, {
                                fileName: "[project]/components/BezelDatePicker.tsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "range",
                                min: 1,
                                max: maxDay,
                                step: 1,
                                value: safeDay,
                                onChange: (e)=>setDay(parseInt(e.target.value, 10)),
                                className: "w-full accent-rose-500"
                            }, void 0, false, {
                                fileName: "[project]/components/BezelDatePicker.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/BezelDatePicker.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/BezelDatePicker.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/BezelDatePicker.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/phoneCountries.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PHONE_COUNTRIES",
    ()=>PHONE_COUNTRIES,
    "getPhoneRule",
    ()=>getPhoneRule
]);
const PHONE_COUNTRIES = [
    {
        code: "+91",
        label: "India (+91)",
        digits: 10
    },
    {
        code: "+974",
        label: "Qatar (+974)",
        digits: 8
    },
    {
        code: "+1",
        label: "United States (+1)",
        digits: 10
    },
    {
        code: "+44",
        label: "United Kingdom (+44)",
        digits: 10
    },
    {
        code: "+971",
        label: "UAE (+971)",
        digits: 9
    },
    {
        code: "+61",
        label: "Australia (+61)",
        digits: 9
    },
    {
        code: "+65",
        label: "Singapore (+65)",
        digits: 8
    },
    {
        code: "+966",
        label: "Saudi Arabia (+966)",
        digits: 9
    },
    {
        code: "+20",
        label: "Egypt (+20)",
        digits: 10
    },
    {
        code: "+880",
        label: "Bangladesh (+880)",
        digits: 10
    }
];
function getPhoneRule(code) {
    return PHONE_COUNTRIES.find((c)=>c.code === code) ?? {
        code,
        label: code,
        digits: 7
    };
}
}),
"[project]/app/onboarding/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>OnboardingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BezelDatePicker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/BezelDatePicker.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$phoneCountries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/phoneCountries.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const COUNTRY_OPTIONS = [
    {
        id: "IN",
        label: "India"
    },
    {
        id: "QA",
        label: "Qatar"
    },
    {
        id: "US",
        label: "United States"
    },
    {
        id: "GB",
        label: "United Kingdom"
    },
    {
        id: "AE",
        label: "United Arab Emirates"
    },
    {
        id: "AU",
        label: "Australia"
    },
    {
        id: "SG",
        label: "Singapore"
    },
    {
        id: "SA",
        label: "Saudi Arabia"
    },
    {
        id: "EG",
        label: "Egypt"
    },
    {
        id: "BD",
        label: "Bangladesh"
    },
    {
        id: "OTHER",
        label: "Other region"
    }
];
function computeAgeFromDob(y, m, d) {
    const today = new Date();
    let age = today.getFullYear() - y;
    const mo = today.getMonth() + 1;
    if (mo < m || mo === m && today.getDate() < d) age -= 1;
    return Math.max(0, age);
}
function getAgeBucketFromAge(age) {
    if (age > 18) return "adult";
    if (age > 14) return "teen";
    if (age > 10) return "tween";
    return "kid";
}
function getInitialState(currentYear) {
    return {
        firstName: "",
        middleName: "",
        lastName: "",
        countryRegion: "",
        dobMonth: 6,
        dobDay: 15,
        dobYear: currentYear - 15,
        role: "Student",
        phoneCountryCode: "+91",
        phoneLocal: "",
        favoriteSubject: "",
        stage: "School",
        stream: "",
        degree: "",
        agePrimary1: "",
        agePrimary2: "",
        ageFollow1: "",
        ageFollow2: ""
    };
}
function TileGrid({ title, options, value, onSelect }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm font-extrabold text-slate-900",
                children: title
            }, void 0, false, {
                fileName: "[project]/app/onboarding/page.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 gap-3",
                children: options.map((opt)=>{
                    const active = opt.id === value;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>onSelect(opt.id),
                        className: [
                            "glass-hover rounded-3xl border-2 p-4 text-left transition",
                            active ? `border-white bg-gradient-to-br ${opt.gradient} text-white shadow-xl` : "border-white/15 bg-white/60 text-slate-800 hover:bg-white/80 hover:shadow-lg"
                        ].join(" "),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-3xl",
                                    children: opt.emoji
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 122,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-sm font-extrabold leading-tight",
                                    children: opt.label
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 123,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 121,
                            columnNumber: 15
                        }, this)
                    }, opt.id, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 110,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/app/onboarding/page.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/onboarding/page.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
function OnboardingPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>new Date(), []);
    const currentYear = today.getFullYear();
    const minYear = currentYear - 60;
    const maxYear = currentYear - 1;
    const [stepIndex, setStepIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>getInitialState(currentYear));
    const computedAge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>computeAgeFromDob(form.dobYear, form.dobMonth, form.dobDay), [
        form.dobYear,
        form.dobMonth,
        form.dobDay
    ]);
    const ageBucket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>getAgeBucketFromAge(computedAge), [
        computedAge
    ]);
    const phoneRule = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$phoneCountries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPhoneRule"])(form.phoneCountryCode), [
        form.phoneCountryCode
    ]);
    const phoneDigitsOnly = form.phoneLocal.replace(/\D/g, "");
    const STREAM_STEP = 8;
    const DEGREE_STEP = 9;
    const totalSteps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (stepIndex < STREAM_STEP) return 9;
        return form.stage === "College" ? 10 : 9;
    }, [
        stepIndex,
        form.stage
    ]);
    const displayStepNumber = stepIndex + 1;
    const canProceed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        switch(stepIndex){
            case 0:
                return form.firstName.trim().length >= 1 && form.lastName.trim().length >= 1;
            case 1:
                return form.countryRegion.length > 0;
            case 2:
                return form.dobYear >= minYear && form.dobYear <= maxYear;
            case 3:
                return form.agePrimary1.length > 0 && form.agePrimary2.length > 0;
            case 4:
                return form.ageFollow1.length > 0 && form.ageFollow2.length > 0;
            case 5:
                return !!form.role;
            case 6:
                return phoneDigitsOnly.length === phoneRule.digits;
            case 7:
                return form.favoriteSubject.trim().length > 0;
            case 8:
                return !!form.stage && form.stream.length > 0;
            case 9:
                return form.degree.trim().length > 0;
            default:
                return false;
        }
    }, [
        form,
        stepIndex,
        phoneDigitsOnly.length,
        phoneRule.digits,
        minYear,
        maxYear
    ]);
    const displayName = [
        form.firstName,
        form.middleName,
        form.lastName
    ].filter(Boolean).join(" ");
    const submit = ()=>{
        const payload = {
            ...form,
            name: displayName,
            stream: form.stream.replace(/-S$|-C$/, ""),
            phone: `${form.phoneCountryCode} ${phoneDigitsOnly}`,
            ageBucket
        };
        localStorage.setItem("explainixProfile", JSON.stringify(payload));
        router.push("/home");
    };
    const goBack = ()=>setStepIndex((prev)=>Math.max(0, prev - 1));
    const goNext = ()=>{
        if (!canProceed) return;
        if (stepIndex === STREAM_STEP) {
            if (form.stage === "College") {
                setStepIndex(DEGREE_STEP);
                return;
            }
            submit();
            return;
        }
        if (stepIndex === DEGREE_STEP) {
            submit();
            return;
        }
        setStepIndex((prev)=>prev + 1);
    };
    const primaryLabel = stepIndex === STREAM_STEP && form.stage !== "College" ? "Finish" : stepIndex === DEGREE_STEP ? "Finish" : "Next";
    const renderAgeTiles = (bucket, mode)=>{
        const isPrimary = mode === "primary";
        const adultPrimary1 = [
            {
                id: "engineering",
                label: "Engineering",
                emoji: "🛠️",
                gradient: "from-yellow-400 to-red-500"
            },
            {
                id: "medicine",
                label: "Medicine",
                emoji: "🩺",
                gradient: "from-red-500 to-pink-500"
            },
            {
                id: "business",
                label: "Business",
                emoji: "📈",
                gradient: "from-amber-400 to-orange-500"
            },
            {
                id: "arts",
                label: "Arts",
                emoji: "🎨",
                gradient: "from-fuchsia-500 to-red-500"
            }
        ];
        const adultPrimary2 = [
            {
                id: "action",
                label: "Action",
                emoji: "💥",
                gradient: "from-red-500 to-orange-400"
            },
            {
                id: "comedy",
                label: "Comedy",
                emoji: "😄",
                gradient: "from-rose-500 to-amber-400"
            },
            {
                id: "scifi",
                label: "Sci-Fi",
                emoji: "🚀",
                gradient: "from-indigo-500 to-red-500"
            },
            {
                id: "adventure",
                label: "Adventure",
                emoji: "🗺️",
                gradient: "from-orange-500 to-red-500"
            }
        ];
        const adultFollow1 = [
            {
                id: "animated",
                label: "Animated",
                emoji: "🖍️",
                gradient: "from-orange-400 to-pink-500"
            },
            {
                id: "live",
                label: "Live Action",
                emoji: "🎬",
                gradient: "from-red-500 to-amber-400"
            },
            {
                id: "series",
                label: "Series",
                emoji: "📺",
                gradient: "from-yellow-400 to-rose-500"
            },
            {
                id: "documentary",
                label: "Documentary",
                emoji: "🧠",
                gradient: "from-amber-400 to-rose-500"
            }
        ];
        const adultFollow2 = [
            {
                id: "quizzes",
                label: "Mini Quizzes",
                emoji: "✅",
                gradient: "from-emerald-400 to-green-500"
            },
            {
                id: "deep",
                label: "Deep Explanations",
                emoji: "🔍",
                gradient: "from-indigo-500 to-sky-500"
            },
            {
                id: "creative",
                label: "Creative Projects",
                emoji: "🧩",
                gradient: "from-fuchsia-500 to-indigo-500"
            },
            {
                id: "practice",
                label: "Practice First",
                emoji: "🏃",
                gradient: "from-orange-500 to-amber-500"
            }
        ];
        const teenPrimary1 = [
            {
                id: "naruto",
                label: "Naruto",
                emoji: "忍",
                gradient: "from-amber-400 to-red-500"
            },
            {
                id: "onepiece",
                label: "One Piece",
                emoji: "🏴‍☠️",
                gradient: "from-orange-500 to-red-500"
            },
            {
                id: "demon",
                label: "Demon Slayer",
                emoji: "🔥",
                gradient: "from-red-500 to-fuchsia-500"
            },
            {
                id: "aot",
                label: "Attack on Titan",
                emoji: "🗿",
                gradient: "from-yellow-400 to-rose-500"
            }
        ];
        const teenPrimary2 = [
            {
                id: "adventure",
                label: "Adventure",
                emoji: "🧭",
                gradient: "from-rose-500 to-orange-400"
            },
            {
                id: "supernatural",
                label: "Supernatural",
                emoji: "👻",
                gradient: "from-indigo-500 to-fuchsia-500"
            },
            {
                id: "sports",
                label: "Sports",
                emoji: "⚽",
                gradient: "from-emerald-400 to-teal-500"
            },
            {
                id: "romance",
                label: "Romance",
                emoji: "💞",
                gradient: "from-pink-500 to-rose-500"
            }
        ];
        const teenFollow1 = [
            {
                id: "fmab",
                label: "Fullmetal Alchemist",
                emoji: "⚗️",
                gradient: "from-amber-400 to-red-500"
            },
            {
                id: "haikyuu",
                label: "Haikyuu!!",
                emoji: "🏐",
                gradient: "from-sky-500 to-indigo-500"
            },
            {
                id: "jujutsu",
                label: "Jujutsu Kaisen",
                emoji: "🌀",
                gradient: "from-indigo-500 to-fuchsia-500"
            },
            {
                id: "drstone",
                label: "Dr. Stone",
                emoji: "🪨",
                gradient: "from-orange-500 to-amber-400"
            }
        ];
        const teenFollow2 = [
            {
                id: "epic",
                label: "Epic Battles",
                emoji: "⚔️",
                gradient: "from-red-500 to-pink-500"
            },
            {
                id: "emotional",
                label: "Emotional",
                emoji: "💧",
                gradient: "from-fuchsia-500 to-rose-500"
            },
            {
                id: "funny",
                label: "Funny Moments",
                emoji: "😂",
                gradient: "from-amber-400 to-orange-500"
            },
            {
                id: "mystery",
                label: "Mystery",
                emoji: "🕵️",
                gradient: "from-indigo-500 to-sky-500"
            }
        ];
        const tweenPrimary1 = [
            {
                id: "spiderman",
                label: "Spider-Man",
                emoji: "🕷️",
                gradient: "from-sky-500 to-indigo-500"
            },
            {
                id: "ironman",
                label: "Iron Man",
                emoji: "🤖",
                gradient: "from-amber-400 to-red-500"
            },
            {
                id: "thor",
                label: "Thor",
                emoji: "⚡",
                gradient: "from-yellow-400 to-orange-500"
            },
            {
                id: "panther",
                label: "Black Panther",
                emoji: "🐆",
                gradient: "from-emerald-400 to-teal-500"
            }
        ];
        const tweenPrimary2 = [
            {
                id: "strength",
                label: "Super Strength",
                emoji: "💪",
                gradient: "from-emerald-400 to-teal-500"
            },
            {
                id: "web",
                label: "Web-Slinging",
                emoji: "🕸️",
                gradient: "from-sky-500 to-indigo-500"
            },
            {
                id: "flight",
                label: "Flight",
                emoji: "🪽",
                gradient: "from-indigo-500 to-sky-500"
            },
            {
                id: "tech",
                label: "Tech Genius",
                emoji: "🧠",
                gradient: "from-amber-400 to-fuchsia-500"
            }
        ];
        const tweenFollow1 = [
            {
                id: "avengers",
                label: "Avengers",
                emoji: "🛡️",
                gradient: "from-blue-500 to-indigo-500"
            },
            {
                id: "xmen",
                label: "X-Men",
                emoji: "🧬",
                gradient: "from-indigo-500 to-purple-500"
            },
            {
                id: "guardians",
                label: "Guardians",
                emoji: "🌌",
                gradient: "from-fuchsia-500 to-indigo-500"
            },
            {
                id: "fantastic",
                label: "Fantastic Four",
                emoji: "🏗️",
                gradient: "from-amber-400 to-orange-500"
            }
        ];
        const tweenFollow2 = [
            {
                id: "leader",
                label: "Leader",
                emoji: "🧭",
                gradient: "from-amber-400 to-red-500"
            },
            {
                id: "defender",
                label: "Defender",
                emoji: "🛡️",
                gradient: "from-emerald-400 to-teal-500"
            },
            {
                id: "speed",
                label: "Speedster",
                emoji: "🏃",
                gradient: "from-orange-500 to-amber-500"
            },
            {
                id: "strategist",
                label: "Smart Strategist",
                emoji: "♟️",
                gradient: "from-indigo-500 to-sky-500"
            }
        ];
        const kidPrimary1 = [
            {
                id: "ben10",
                label: "Ben 10",
                emoji: "👾",
                gradient: "from-sky-500 to-indigo-500"
            },
            {
                id: "sponge",
                label: "SpongeBob",
                emoji: "🧽",
                gradient: "from-amber-400 to-orange-500"
            },
            {
                id: "pokemon",
                label: "Pokemon",
                emoji: "⚡",
                gradient: "from-yellow-400 to-red-500"
            },
            {
                id: "doraemon",
                label: "Doraemon",
                emoji: "🔵",
                gradient: "from-sky-500 to-teal-500"
            }
        ];
        const kidPrimary2 = [
            {
                id: "silly",
                label: "Fun & Silly",
                emoji: "😜",
                gradient: "from-pink-500 to-rose-500"
            },
            {
                id: "mystery",
                label: "Mystery",
                emoji: "🕵️",
                gradient: "from-indigo-500 to-sky-500"
            },
            {
                id: "space",
                label: "Space",
                emoji: "🪐",
                gradient: "from-indigo-500 to-purple-500"
            },
            {
                id: "action",
                label: "Action",
                emoji: "💥",
                gradient: "from-red-500 to-orange-400"
            }
        ];
        const kidFollow1 = [
            {
                id: "pj",
                label: "PJ Masks",
                emoji: "🦸",
                gradient: "from-fuchsia-500 to-indigo-500"
            },
            {
                id: "tmnt",
                label: "TMNT",
                emoji: "🐢",
                gradient: "from-emerald-400 to-teal-500"
            },
            {
                id: "caillou",
                label: "Caillou",
                emoji: "🧸",
                gradient: "from-amber-400 to-orange-500"
            },
            {
                id: "peppa",
                label: "Peppa Pig",
                emoji: "🐷",
                gradient: "from-rose-500 to-pink-500"
            }
        ];
        const kidFollow2 = [
            {
                id: "gadgets",
                label: "Super Gadgets",
                emoji: "🧰",
                gradient: "from-amber-400 to-red-500"
            },
            {
                id: "robot",
                label: "Robot Friend",
                emoji: "🤖",
                gradient: "from-indigo-500 to-sky-500"
            },
            {
                id: "magic",
                label: "Magic Notebook",
                emoji: "📓",
                gradient: "from-fuchsia-500 to-rose-500"
            },
            {
                id: "flying",
                label: "Flying Backpack",
                emoji: "🎒",
                gradient: "from-orange-500 to-amber-400"
            }
        ];
        if (bucket === "adult") {
            if (isPrimary) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                            title: "Which college/path?",
                            options: adultPrimary1,
                            value: form.agePrimary1,
                            onSelect: (id)=>setForm((prev)=>({
                                        ...prev,
                                        agePrimary1: id
                                    }))
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 340,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                            title: "What movie do you prefer?",
                            options: adultPrimary2,
                            value: form.agePrimary2,
                            onSelect: (id)=>setForm((prev)=>({
                                        ...prev,
                                        agePrimary2: id
                                    }))
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 346,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true);
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                        title: "Pick a movie format",
                        options: adultFollow1,
                        value: form.ageFollow1,
                        onSelect: (id)=>setForm((prev)=>({
                                    ...prev,
                                    ageFollow1: id
                                }))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 357,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                        title: "How should Explainix teach?",
                        options: adultFollow2,
                        value: form.ageFollow2,
                        onSelect: (id)=>setForm((prev)=>({
                                    ...prev,
                                    ageFollow2: id
                                }))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 363,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true);
        }
        if (bucket === "teen") {
            if (isPrimary) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                            title: "Which anime do you like?",
                            options: teenPrimary1,
                            value: form.agePrimary1,
                            onSelect: (id)=>setForm((prev)=>({
                                        ...prev,
                                        agePrimary1: id
                                    }))
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 377,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                            title: "Pick an anime style",
                            options: teenPrimary2,
                            value: form.agePrimary2,
                            onSelect: (id)=>setForm((prev)=>({
                                        ...prev,
                                        agePrimary2: id
                                    }))
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 383,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true);
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                        title: "Pick another anime",
                        options: teenFollow1,
                        value: form.ageFollow1,
                        onSelect: (id)=>setForm((prev)=>({
                                    ...prev,
                                    ageFollow1: id
                                }))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 394,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                        title: "Choose the story vibe",
                        options: teenFollow2,
                        value: form.ageFollow2,
                        onSelect: (id)=>setForm((prev)=>({
                                    ...prev,
                                    ageFollow2: id
                                }))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 400,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true);
        }
        if (bucket === "tween") {
            if (isPrimary) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                            title: "Which Marvel character?",
                            options: tweenPrimary1,
                            value: form.agePrimary1,
                            onSelect: (id)=>setForm((prev)=>({
                                        ...prev,
                                        agePrimary1: id
                                    }))
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 414,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                            title: "Pick a power",
                            options: tweenPrimary2,
                            value: form.agePrimary2,
                            onSelect: (id)=>setForm((prev)=>({
                                        ...prev,
                                        agePrimary2: id
                                    }))
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 420,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true);
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                        title: "Pick a superhero team",
                        options: tweenFollow1,
                        value: form.ageFollow1,
                        onSelect: (id)=>setForm((prev)=>({
                                    ...prev,
                                    ageFollow1: id
                                }))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 431,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                        title: "What role do you like?",
                        options: tweenFollow2,
                        value: form.ageFollow2,
                        onSelect: (id)=>setForm((prev)=>({
                                    ...prev,
                                    ageFollow2: id
                                }))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 437,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true);
        }
        if (isPrimary) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                        title: "Which cartoon do you prefer?",
                        options: kidPrimary1,
                        value: form.agePrimary1,
                        onSelect: (id)=>setForm((prev)=>({
                                    ...prev,
                                    agePrimary1: id
                                }))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 450,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                        title: "Pick a cartoon vibe",
                        options: kidPrimary2,
                        value: form.agePrimary2,
                        onSelect: (id)=>setForm((prev)=>({
                                    ...prev,
                                    agePrimary2: id
                                }))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 456,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                    title: "Pick another cartoon",
                    options: kidFollow1,
                    value: form.ageFollow1,
                    onSelect: (id)=>setForm((prev)=>({
                                ...prev,
                                ageFollow1: id
                            }))
                }, void 0, false, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 468,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                    title: "Pick your favourite gadget/tool",
                    options: kidFollow2,
                    value: form.ageFollow2,
                    onSelect: (id)=>setForm((prev)=>({
                                ...prev,
                                ageFollow2: id
                            }))
                }, void 0, false, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 474,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true);
    };
    const inputCompact = "w-full rounded-2xl border border-slate-200/80 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 shadow-sm outline-none focus:border-red-400 focus:ring-1 focus:ring-red-200";
    const renderStep = ()=>{
        switch(stepIndex){
            case 0:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "step-in space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-extrabold text-slate-900",
                            children: "Enter your name"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 492,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-xs font-bold text-slate-600",
                                    children: "First name"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 494,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: inputCompact,
                                    value: form.firstName,
                                    onChange: (e)=>setForm((p)=>({
                                                ...p,
                                                firstName: e.target.value
                                            })),
                                    placeholder: "First name",
                                    autoComplete: "given-name"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 495,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 493,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-xs font-bold text-slate-600",
                                    children: "Middle name (optional)"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 504,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: inputCompact,
                                    value: form.middleName,
                                    onChange: (e)=>setForm((p)=>({
                                                ...p,
                                                middleName: e.target.value
                                            })),
                                    placeholder: "Middle name",
                                    autoComplete: "additional-name"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 505,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 503,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-xs font-bold text-slate-600",
                                    children: "Last name"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 514,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: inputCompact,
                                    value: form.lastName,
                                    onChange: (e)=>setForm((p)=>({
                                                ...p,
                                                lastName: e.target.value
                                            })),
                                    placeholder: "Last name",
                                    autoComplete: "family-name"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 515,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 513,
                            columnNumber: 13
                        }, this)
                    ]
                }, stepIndex, true, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 491,
                    columnNumber: 11
                }, this);
            case 1:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "step-in space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-extrabold text-slate-900",
                            children: "Country / region"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 529,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-semibold text-slate-600",
                            children: "Where are you learning from?"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 530,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 gap-2",
                            children: COUNTRY_OPTIONS.map((c)=>{
                                const active = form.countryRegion === c.id;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setForm((p)=>({
                                                ...p,
                                                countryRegion: c.id
                                            })),
                                    className: [
                                        "rounded-2xl border-2 px-3 py-3 text-left text-sm font-extrabold transition",
                                        active ? "border-red-500 bg-gradient-to-br from-red-500 to-orange-400 text-white shadow-md" : "border-white/20 bg-white/70 text-slate-800 hover:bg-white"
                                    ].join(" "),
                                    children: c.label
                                }, c.id, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 535,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 531,
                            columnNumber: 13
                        }, this)
                    ]
                }, stepIndex, true, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 528,
                    columnNumber: 11
                }, this);
            case 2:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "step-in space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-extrabold text-slate-900",
                            children: "Date of birth"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 557,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$BezelDatePicker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BezelDatePicker"], {
                            minYear: minYear,
                            maxYear: maxYear,
                            month: form.dobMonth,
                            day: form.dobDay,
                            year: form.dobYear,
                            onChange: ({ month, day, year })=>setForm((p)=>({
                                        ...p,
                                        dobMonth: month,
                                        dobDay: day,
                                        dobYear: year
                                    })),
                            computedAge: computedAge
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 558,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl bg-white/70 px-3 py-2 shadow-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-extrabold text-slate-700",
                                    children: "Age group"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 570,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-bold text-slate-600",
                                    children: ageBucket === "adult" ? "Over 18" : ageBucket === "teen" ? "Over 14" : ageBucket === "tween" ? "Over 10" : "6 and up"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 571,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 569,
                            columnNumber: 13
                        }, this)
                    ]
                }, stepIndex, true, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 556,
                    columnNumber: 11
                }, this);
            case 3:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "step-in space-y-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-extrabold text-slate-900",
                            children: "Pick your favorites"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 581,
                            columnNumber: 13
                        }, this),
                        renderAgeTiles(ageBucket, "primary")
                    ]
                }, stepIndex, true, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 580,
                    columnNumber: 11
                }, this);
            case 4:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "step-in space-y-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-extrabold text-slate-900",
                            children: "A few more picks"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 589,
                            columnNumber: 13
                        }, this),
                        renderAgeTiles(ageBucket, "followup")
                    ]
                }, stepIndex, true, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 588,
                    columnNumber: 11
                }, this);
            case 5:
                {
                    const roleOptions = [
                        {
                            id: "Student",
                            label: "Student",
                            emoji: "🧑‍🎓",
                            gradient: "from-indigo-500 to-sky-500"
                        },
                        {
                            id: "Mentor",
                            label: "Mentor",
                            emoji: "🧠",
                            gradient: "from-fuchsia-500 to-purple-500"
                        }
                    ];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "step-in space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-lg font-extrabold text-slate-900",
                                children: "Student or Mentor?"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/page.tsx",
                                lineNumber: 601,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                                title: "Choose one",
                                options: roleOptions,
                                value: form.role,
                                onSelect: (id)=>setForm((p)=>({
                                            ...p,
                                            role: id
                                        }))
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/page.tsx",
                                lineNumber: 602,
                                columnNumber: 13
                            }, this)
                        ]
                    }, stepIndex, true, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 600,
                        columnNumber: 11
                    }, this);
                }
            case 6:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "step-in space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-extrabold text-slate-900",
                            children: "Phone number"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 615,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-semibold text-slate-600",
                            children: [
                                "Enter ",
                                phoneRule.digits,
                                " digits for ",
                                phoneRule.label
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 616,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    className: `${inputCompact} max-w-[140px] shrink-0`,
                                    value: form.phoneCountryCode,
                                    onChange: (e)=>setForm((p)=>({
                                                ...p,
                                                phoneCountryCode: e.target.value
                                            })),
                                    "aria-label": "Country code",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$phoneCountries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PHONE_COUNTRIES"].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: c.code,
                                            children: c.label
                                        }, c.code, false, {
                                            fileName: "[project]/app/onboarding/page.tsx",
                                            lineNumber: 627,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 620,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    inputMode: "numeric",
                                    className: inputCompact,
                                    value: form.phoneLocal,
                                    onChange: (e)=>setForm((p)=>({
                                                ...p,
                                                phoneLocal: e.target.value.replace(/\D/g, "")
                                            })),
                                    placeholder: "Phone number",
                                    autoComplete: "tel-national"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 632,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 619,
                            columnNumber: 13
                        }, this)
                    ]
                }, stepIndex, true, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 614,
                    columnNumber: 11
                }, this);
            case 7:
                {
                    const subjectOptions = [
                        {
                            id: "Science",
                            label: "Science",
                            emoji: "🧪",
                            gradient: "from-emerald-400 to-teal-500"
                        },
                        {
                            id: "Math",
                            label: "Math",
                            emoji: "➗",
                            gradient: "from-yellow-400 to-orange-500"
                        },
                        {
                            id: "English",
                            label: "English",
                            emoji: "📚",
                            gradient: "from-sky-500 to-indigo-500"
                        },
                        {
                            id: "History",
                            label: "History",
                            emoji: "🏺",
                            gradient: "from-orange-500 to-amber-400"
                        },
                        {
                            id: "Coding",
                            label: "Coding",
                            emoji: "💻",
                            gradient: "from-indigo-500 to-sky-500"
                        },
                        {
                            id: "Arts",
                            label: "Arts",
                            emoji: "🎨",
                            gradient: "from-fuchsia-500 to-rose-500"
                        }
                    ];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "step-in space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-lg font-extrabold text-slate-900",
                                children: "Favourite subject"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/page.tsx",
                                lineNumber: 655,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                                title: "Tap a tile",
                                options: subjectOptions,
                                value: form.favoriteSubject,
                                onSelect: (id)=>setForm((p)=>({
                                            ...p,
                                            favoriteSubject: id
                                        }))
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/page.tsx",
                                lineNumber: 656,
                                columnNumber: 13
                            }, this)
                        ]
                    }, stepIndex, true, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 654,
                        columnNumber: 11
                    }, this);
                }
            case 8:
                {
                    const stageOptions = [
                        {
                            id: "School",
                            label: "School",
                            emoji: "🏫",
                            gradient: "from-emerald-400 to-teal-500"
                        },
                        {
                            id: "College",
                            label: "College",
                            emoji: "🏛️",
                            gradient: "from-amber-400 to-orange-500"
                        }
                    ];
                    const streamSchool = [
                        {
                            id: "STEM-S",
                            label: "STEM",
                            emoji: "🧠",
                            gradient: "from-sky-500 to-indigo-500"
                        },
                        {
                            id: "Medical-S",
                            label: "Medical",
                            emoji: "🩺",
                            gradient: "from-red-500 to-rose-500"
                        },
                        {
                            id: "Commerce-S",
                            label: "Commerce",
                            emoji: "📈",
                            gradient: "from-orange-500 to-amber-400"
                        },
                        {
                            id: "Arts-S",
                            label: "Arts",
                            emoji: "🎭",
                            gradient: "from-fuchsia-500 to-purple-500"
                        },
                        {
                            id: "Humanities-S",
                            label: "Humanities",
                            emoji: "🏛️",
                            gradient: "from-amber-400 to-rose-500"
                        },
                        {
                            id: "Other-S",
                            label: "Other",
                            emoji: "✨",
                            gradient: "from-indigo-500 to-sky-500"
                        }
                    ];
                    const streamCollege = [
                        {
                            id: "STEM-C",
                            label: "STEM",
                            emoji: "🧠",
                            gradient: "from-sky-500 to-indigo-500"
                        },
                        {
                            id: "Medical-C",
                            label: "Medical",
                            emoji: "🩺",
                            gradient: "from-red-500 to-rose-500"
                        },
                        {
                            id: "Commerce-C",
                            label: "Commerce",
                            emoji: "📈",
                            gradient: "from-orange-500 to-amber-400"
                        },
                        {
                            id: "Arts-C",
                            label: "Arts",
                            emoji: "🎭",
                            gradient: "from-fuchsia-500 to-purple-500"
                        },
                        {
                            id: "Law-C",
                            label: "Law",
                            emoji: "⚖️",
                            gradient: "from-stone-500 to-amber-600"
                        },
                        {
                            id: "Other-C",
                            label: "Other",
                            emoji: "✨",
                            gradient: "from-indigo-500 to-sky-500"
                        }
                    ];
                    const streamOptions = form.stage === "College" ? streamCollege : streamSchool;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "step-in space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-lg font-extrabold text-slate-900",
                                children: "School or college stream"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/page.tsx",
                                lineNumber: 690,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                                title: "Stage",
                                options: stageOptions,
                                value: form.stage,
                                onSelect: (id)=>setForm((p)=>({
                                            ...p,
                                            stage: id,
                                            stream: ""
                                        }))
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/page.tsx",
                                lineNumber: 691,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                                title: form.stage === "College" ? "College stream" : "School stream",
                                options: streamOptions,
                                value: form.stream,
                                onSelect: (id)=>setForm((p)=>({
                                            ...p,
                                            stream: id
                                        }))
                            }, `stream-${form.stage}`, false, {
                                fileName: "[project]/app/onboarding/page.tsx",
                                lineNumber: 703,
                                columnNumber: 13
                            }, this)
                        ]
                    }, stepIndex, true, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 689,
                        columnNumber: 11
                    }, this);
                }
            case 9:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "step-in space-y-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-extrabold text-slate-900",
                            children: "Which degree?"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 717,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TileGrid, {
                            title: "Pick one",
                            options: [
                                {
                                    id: "B.Tech",
                                    label: "B.Tech",
                                    emoji: "🛠️",
                                    gradient: "from-amber-400 to-red-500"
                                },
                                {
                                    id: "B.Sc",
                                    label: "B.Sc",
                                    emoji: "🔬",
                                    gradient: "from-emerald-400 to-teal-500"
                                },
                                {
                                    id: "MBA",
                                    label: "MBA",
                                    emoji: "💼",
                                    gradient: "from-orange-500 to-amber-400"
                                },
                                {
                                    id: "MBBS",
                                    label: "MBBS",
                                    emoji: "🩺",
                                    gradient: "from-red-500 to-rose-500"
                                },
                                {
                                    id: "B.Arts",
                                    label: "B.Arts",
                                    emoji: "🎨",
                                    gradient: "from-fuchsia-500 to-rose-500"
                                },
                                {
                                    id: "Other",
                                    label: "Other",
                                    emoji: "✨",
                                    gradient: "from-indigo-500 to-sky-500"
                                }
                            ],
                            value: form.degree,
                            onSelect: (id)=>setForm((p)=>({
                                        ...p,
                                        degree: id
                                    }))
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 718,
                            columnNumber: 13
                        }, this)
                    ]
                }, stepIndex, true, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 716,
                    columnNumber: 11
                }, this);
            default:
                return null;
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "mx-auto flex min-h-[100dvh] w-full max-w-[430px] flex-col bg-gradient-to-b from-amber-100 via-rose-100 to-stone-200 px-5 pb-8 pt-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-4 flex items-start justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: goBack,
                        disabled: stepIndex === 0,
                        className: "flex h-10 w-10 items-center justify-center rounded-2xl bg-white/70 shadow-sm transition disabled:opacity-40",
                        "aria-label": "Back",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xl",
                            children: "←"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/page.tsx",
                            lineNumber: 749,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 742,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 px-3 text-right",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-extrabold text-slate-700",
                                children: [
                                    "Step ",
                                    displayStepNumber,
                                    " / ",
                                    totalSteps
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/page.tsx",
                                lineNumber: 753,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 h-2 w-full overflow-hidden rounded-full bg-white/70",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full rounded-full bg-gradient-to-r from-red-500 to-amber-400 transition-all",
                                    style: {
                                        width: `${displayStepNumber / totalSteps * 100}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/page.tsx",
                                    lineNumber: 757,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/page.tsx",
                                lineNumber: 756,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/page.tsx",
                        lineNumber: 752,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/page.tsx",
                lineNumber: 741,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "min-h-0 flex-1 rounded-3xl bg-white/85 p-5 shadow-xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: renderStep()
                }, void 0, false, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 766,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/onboarding/page.tsx",
                lineNumber: 765,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-5 shrink-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: goNext,
                    disabled: !canProceed,
                    className: [
                        "w-full rounded-3xl px-5 py-4 text-base font-extrabold shadow-lg transition",
                        canProceed ? "bg-gradient-to-r from-red-500 to-orange-400 text-white hover:scale-[1.01]" : "cursor-not-allowed bg-white/70 text-slate-400 shadow-none"
                    ].join(" "),
                    children: primaryLabel
                }, void 0, false, {
                    fileName: "[project]/app/onboarding/page.tsx",
                    lineNumber: 770,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/onboarding/page.tsx",
                lineNumber: 769,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/onboarding/page.tsx",
        lineNumber: 740,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_02lqsn3._.js.map