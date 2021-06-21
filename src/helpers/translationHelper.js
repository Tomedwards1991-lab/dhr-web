import React from 'react';
import { Trans, useTranslation } from 'react-i18next'

export function $$(cell) {
    const { t } = useTranslation();

    return <Trans t={t}>{cell}</Trans>;
}