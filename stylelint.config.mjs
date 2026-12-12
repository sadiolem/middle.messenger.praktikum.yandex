/** @type {import("stylelint").Config} */
export default {
    extends: ["stylelint-config-standard-scss"],
    rules: {
        // переменные в :root сгруппированы по смыслу пустыми строками
        "custom-property-empty-line-before": null,
    },
};
