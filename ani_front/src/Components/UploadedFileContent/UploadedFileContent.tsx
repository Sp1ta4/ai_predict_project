import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

import { convertSizeToKb } from '@/lib/utils'
import { useState } from 'react'
import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const UploadedFileContent = ({
  file,
  removeFile,
}: {
  file: File
  removeFile: () => void
}) => {
  const [open, setOpen] = useState(false)
  const { t } = useTranslation();

  return (
    <Card className="content-between">
      <CardHeader>
        <CardTitle
          className="
			    break-words
			    sm:whitespace-normal         
			    whitespace-nowrap
			    sm:overflow-visible 
			    overflow-hidden
			    sm:text-clip
			    text-ellipsis
			  "
        >
          {file.name}
        </CardTitle>

        <CardDescription>{convertSizeToKb(file.size)} Kb</CardDescription>
        <AlertDialog open={open} onOpenChange={setOpen}>
          <AlertDialogTrigger asChild></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle> {t('image_preview')}</AlertDialogTitle>
              <AlertDialogDescription>
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  className="max-h-[70vh] object-contain mx-auto"
                />
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="cursor-pointer">
                {t('cancel')}
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <CardAction>
          <Button
            variant="link"
            onClick={removeFile}
            className="cursor-pointer"
          >
            <X className="w-5 h-5" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Button
          onClick={() => setOpen(true)}
          className="w-full cursor-pointer"
          variant="outline"
        >
          {t('preview')}
        </Button>
      </CardContent>
    </Card>
  )
}

export default UploadedFileContent
