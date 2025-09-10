import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { useTranslation } from 'react-i18next'

type propsType = {
  open: boolean
  result: number
  onOpenChange: React.Dispatch<React.SetStateAction<boolean>>
}

export function DialogAlert({ open, onOpenChange, result }: propsType) {  
  const percent = (result * 100).toFixed(1);
  const {t} = useTranslation();

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogTrigger asChild></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t('ai_text_probability')} {percent}%
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t('predict_warning')}
            <br />
            {t('predict_warning_2')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction
            className="cursor-pointer"
            onClick={() => onOpenChange(false)}
          >
            {t('cancel')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
