import { useEffect, useRef } from 'react';
import { Form } from 'antd';
import { CommonStatus } from '@/lib/enums/status';
import { QuestionType } from '@/lib/enums/question';
import { ensureSingleTypeAnswers, ensureTrueFalseAnswers } from '../utils';

type QuestionFormMode = 'create' | 'edit' | 'view';

interface UseQuestionFormModalProps {
  mode: QuestionFormMode;
  question: any | null;
  onCancel: () => void;
  onSubmit: (payload: any) => Promise<void> | void;
}

export function useQuestionFormModal({
  mode,
  question,
  onCancel,
  onSubmit,
}: UseQuestionFormModalProps) {
  const [form] = Form.useForm();
  const questionType = Form.useWatch('type', form);
  const previousQuestionTypeRef = useRef<number | undefined>(undefined);
  const filesRef = useRef<{ image: File | null; audio: File | null; video: File | null }>({
    image: null,
    audio: null,
    video: null,
  });
  const removeFilesRef = useRef<{ image: boolean; audio: boolean; video: boolean }>({
    image: false,
    audio: false,
    video: false,
  });
  const setFile = (type: 'image' | 'audio' | 'video', file: File | null) => {
    filesRef.current[type] = file;
    removeFilesRef.current[type] = file === null;
  };

  // Reset / hydrate form when mode or question changes
  // setFieldsValue does NOT trigger onValuesChange, so no skipRef needed
  useEffect(() => {
    const initialValues =
      mode === 'create'
        ? { type: QuestionType.SINGLE, status: CommonStatus.ACTIVE, isPublic: false, answers: [] }
        : {
            ...question,
            answers: (question?.answers || []).map((answer: any) => ({
              content: answer?.content,
              isCorrect: Boolean(answer?.isCorrect),
            })),
          };

    previousQuestionTypeRef.current = initialValues.type;
    form.resetFields();
    form.setFieldsValue(initialValues);
    filesRef.current = { image: null, audio: null, video: null };
    removeFilesRef.current = { image: false, audio: false, video: false };
  }, [mode, question, form]);

  // Called by <Form onValuesChange> — only fires on user interaction, never on setFieldsValue
  const onValuesChange = (changedValues: any) => {
    if (!('type' in changedValues)) return;

    const newType: number = changedValues.type;
    const previousType = previousQuestionTypeRef.current;

    previousQuestionTypeRef.current = newType;

    const currentAnswers = form.getFieldValue('answers') || [];

    if (previousType === QuestionType.TRUE_FALSE && newType !== QuestionType.TRUE_FALSE) {
      form.setFieldValue('answers', []);
      return;
    }

    if (
      previousType !== undefined &&
      previousType !== QuestionType.TRUE_FALSE &&
      newType === QuestionType.TRUE_FALSE
    ) {
      form.setFieldValue('answers', ensureTrueFalseAnswers(currentAnswers));
      return;
    }

    if (newType === QuestionType.SHORT_ANSWER) {
      form.setFieldValue(
        'answers',
        currentAnswers.map((a: any) => ({ ...a, isCorrect: true }))
      );
      return;
    }

    if (previousType === QuestionType.SHORT_ANSWER) {
      const reset = currentAnswers.map((a: any) => ({ ...a, isCorrect: false }));
      form.setFieldValue(
        'answers',
        newType === QuestionType.SINGLE ? ensureSingleTypeAnswers(reset) : reset
      );
      return;
    }

    if (newType === QuestionType.SINGLE) {
      form.setFieldValue('answers', ensureSingleTypeAnswers(currentAnswers));
    }
  };

  // Ensure only one correct answer for SINGLE type
  const handleSwitchSingle = (checked: boolean, index: number) => {
    const answers = [...(form.getFieldValue('answers') || [])];

    if (!checked) {
      answers[index] = { ...(answers[index] || {}), isCorrect: false };
      form.setFieldValue('answers', answers);
      return;
    }

    form.setFieldValue(
      'answers',
      answers.map((answer, answerIndex) => ({ ...answer, isCorrect: answerIndex === index }))
    );
  };

  const handleOk = async () => {
    if (mode === 'view') {
      onCancel();
      return;
    }

    try {
      const values = await form.validateFields();
      let answers = (values.answers || []).map((answer: any) => ({
        content: answer?.content,
        isCorrect: Boolean(answer?.isCorrect),
      }));

      if (values.type === QuestionType.SHORT_ANSWER) {
        answers = answers.map((a: any) => ({
          content: a.content?.trim().toLowerCase() ?? '',
          isCorrect: true,
        }));
      } else if (values.type === QuestionType.TRUE_FALSE) {
        answers = ensureTrueFalseAnswers(answers);
      } else if (values.type === QuestionType.SINGLE) {
        answers = ensureSingleTypeAnswers(answers);
      }

      await onSubmit({
        ...values,
        isPublic: values.isPublic ?? false,
        answers,
        status: CommonStatus.ACTIVE,
        imageFile: filesRef.current.image,
        audioFile: filesRef.current.audio,
        videoFile: filesRef.current.video,
        removeImageFile: removeFilesRef.current.image,
        removeAudioFile: removeFilesRef.current.audio,
        removeVideoFile: removeFilesRef.current.video,
      });
    } catch (error: any) {
      if (error?.errorFields) return;
    }
  };

  return {
    form,
    questionType,
    handleSwitchSingle,
    handleOk,
    onValuesChange,
    setFile,
  };
}
