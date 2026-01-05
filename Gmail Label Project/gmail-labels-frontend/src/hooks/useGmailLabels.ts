import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getLabels, createLabel, updateLabel, deleteLabel } from '../api/gmailApi';

type Label = { id: string; name: string };

export const useLabels = () => {
  const queryClient = useQueryClient();

  const { data: labelsData, isLoading, isError } = useQuery<Label[]>({
    queryKey: ['labels'],
    queryFn: getLabels,
  });

  const labels = labelsData ? [...labelsData].reverse() : [];

  const createLabelMutation = useMutation({
    mutationFn: createLabel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['labels'] });
    },
  });

  const updateLabelMutation = useMutation({
    mutationFn: ({ labelId, labelName }: { labelId: string; labelName: string }) =>
      updateLabel(labelId, labelName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['labels'] });
    },
  });

  const deleteLabelMutation = useMutation({
    mutationFn: deleteLabel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['labels'] });
    },
  });

  return {
    labels,
    isLoading,
    isError,
    createLabelMutation,
    updateLabelMutation,
    deleteLabelMutation,
  };
};
