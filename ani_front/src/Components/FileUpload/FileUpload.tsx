import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Loader2Icon, Upload } from 'lucide-react'
import { useRef, useState, useCallback } from 'react'
import styles from './file-upload.module.sass'
import { cn } from '@/lib/utils'
import { postDataForPredict } from '@/services/api'
import { Toaster, toast } from 'sonner'
import { DialogAlert } from '../DialogAlert/DialogAlert'
import UploadedFileContent from '../UploadedFileContent/UploadedFileContent'
import { useTranslation } from 'react-i18next'

const FileUploadComponent = () => {
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [dragging, setDragging] = useState(false)
  const [isTextareaInFocus, setIsTextareaInFocus] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [result, setResult] = useState(0)

  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const { t } = useTranslation()

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const uploadedFile = event.target.files?.[0] ?? null
      if (uploadedFile) {
        setFile(uploadedFile)
      }
    },
    []
  )

  const handleDragOver = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault()
      setDragging(true)
    },
    []
  )

  const handleDragLeave = useCallback(() => {
    setDragging(false)
  }, [])

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    const uploadedFile = event.dataTransfer.files[0]
    if (uploadedFile) {
      setFile(uploadedFile)
    }
  }, [])
const handleRemoveFile = useCallback(() => setFile(null), [])

  const handleFocus = useCallback(() => setIsTextareaInFocus(true), [])
  const handleBlur = useCallback(() => setIsTextareaInFocus(false), [])

  const handleButtonClick = useCallback(async () => {
    if (!textareaRef.current && !file) return

    setLoading(true)
    try {
      const text = textareaRef.current?.value || ''
      const data = await postDataForPredict(file, text)
      setResult(data.data.result.probability_ai_generated)
      toast.success(t('data_successfully_sent'))

      if (data.status === 200) {
        setDialogOpen(true)
      }
    } catch (error) {
      toast.error(t('server_error_please_try_later'))
      console.error('Ошибка при отправке:', error)
    } finally {
      setLoading(false)
      setFile(null)
      if (textareaRef.current) {
        textareaRef.current.value = ''
      }
    }
  }, [file, t])

  const isSendDisabled = !textareaRef.current?.value && !file

  return (
    <div className="grid w-[800px] max-h-[600px] gap-2 relative">
      <DialogAlert
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        result={result}
      />

      <div className="h-[400px] grid items-center">
        {file ? (
          <UploadedFileContent file={file} removeFile={handleRemoveFile} />
        ) : (
          <>
            <Textarea
              className={cn(
                'focus-visible:ring-0 focus-visible:shadow-none no-ring p-3 bg-[#e7e5e4] resize-none h-full',
                {
                  [styles.textareaSolid]: isTextareaInFocus,
                  [styles.textareaDashed]: !isTextareaInFocus,
                  ['bg-[#cbd5e1]']: dragging,
                }
              )}
              ref={textareaRef}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />

            {!isTextareaInFocus && !textareaRef.current?.value && (
              <div
                className="text-center flex flex-col justify-center items-center absolute 
                  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  sm:w-[500px]
                  sm:h-[200px] w-[90%] max-w-[600px] h-auto p-4"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <span className="hidden md:inline break-words">
                  {t('drop_file_text')}
                </span>
                <span className="mt-3 break-words">{t('file_formats')}</span>

                <Button
                  variant="outline"
                  size="sm"
                  className="mt-2 cursor-pointer"
                  onClick={handleUploadClick}
                >
                  <Upload /> {t('upload')}
                </Button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".png, .jpg, .jpeg"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            )}
          </>
        )}
      </div>

      {loading ? (
        <Button size="sm" disabled>
          <Loader2Icon className="animate-spin" />
          {t('please_wait')}
        </Button>
      ) : (
        <Button
          onClick={handleButtonClick}
          className="cursor-pointer"
          disabled={isSendDisabled}
        >
          {t('send_to_ai')}
        </Button>
      )}

      <Toaster />
    </div>
  )
}

export default FileUploadComponent
