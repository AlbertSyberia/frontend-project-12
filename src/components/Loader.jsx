import { useTranslation } from 'react-i18next';

export function Loader () {
    const { t } = useTranslation();
    return (
        <div>
            <p>{t('common.loading')}</p>
        </div>
    )
}