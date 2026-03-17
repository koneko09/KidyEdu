import { useEffect, useRef, useCallback } from 'react';
import { Form } from 'antd';
import type { FormInstance } from 'antd';
import { QuestionType } from '@/lib/enums/question';
import { ensureSingleTypeAnswers, ensureTrueFalseAnswers } from '@/pages/user/questions/utils';

export function useAdminQuestionForm(form: FormInstance, mode?: string, record?: any) {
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

  // Reset file refs whenever the form opens with a new record/mode
  useEffect(() => {
    filesRef.current = { image: null, audio: null, video: null };
    removeFilesRef.current = { image: false, audio: false, video: false };
  }, [mode, record]);

  useEffect(() => {
    const previousType = previousQuestionTypeRef.current;
    previousQuestionTypeRef.current = questionType;

    // Skip on initial load (previousType undefined) and on form reset (questionType undefined)
    // This prevents mutating answers when setFieldsValue populates the form on edit/view open.
    if (previousType === undefined || questionType === undefined) return;

    const currentAnswers = form.getFieldValue('answers') || [];

    if (previousType === QuestionType.TRUE_FALSE && questionType !== QuestionType.TRUE_FALSE) {
      form.setFieldValue('answers', []);
      return;
    }

    if (previousType !== QuestionType.TRUE_FALSE && questionType === QuestionType.TRUE_FALSE) {
      form.setFieldValue('answers', ensureTrueFalseAnswers(currentAnswers));
      return;
    }

    if (questionType === QuestionType.SHORT_ANSWER) {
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
        questionType === QuestionType.SINGLE ? ensureSingleTypeAnswers(reset) : reset
      );
      return;
    }

    if (questionType === QuestionType.SINGLE) {
      form.setFieldValue('answers', ensureSingleTypeAnswers(currentAnswers));
    }
  }, [questionType, form]);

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

  /** Called by FileInput — null means user explicitly removed the file. */
  const setFile = (type: 'image' | 'audio' | 'video', file: File | null) => {
    filesRef.current[type] = file;
    removeFilesRef.current[type] = file === null;
  };

  /** Returns the current file payload for use in transformBeforeSubmit. Reads refs at call time. */
  const getFilesPayload = useCallback(
    () => ({
      imageFile: filesRef.current.image,
      audioFile: filesRef.current.audio,
      videoFile: filesRef.current.video,
      removeImageFile: removeFilesRef.current.image,
      removeAudioFile: removeFilesRef.current.audio,
      removeVideoFile: removeFilesRef.current.video,
    }),
    []
  );

  return { questionType, handleSwitchSingle, setFile, getFilesPayload };
}
