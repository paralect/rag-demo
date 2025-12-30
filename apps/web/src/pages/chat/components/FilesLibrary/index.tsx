import { Badge, Button, Checkbox, Flex, Group, Loader, Paper, ScrollArea, Stack, Text, Title } from '@mantine/core';
import { Dropzone, MIME_TYPES } from '@mantine/dropzone';
import { notifications } from '@mantine/notifications';
import { IconTrash } from '@tabler/icons-react';
import { FILE_STATUS_COLORS } from 'pages/chat/constants';
import { formatFileSize } from 'pages/chat/utils';

import { chatApi } from 'resources/chat';

import { FILE_STATUS } from 'types';

interface FilesLibraryProps {
  selectedFiles: string[];
  onSelectedFilesChange: (files: string[]) => void;
}

const FilesLibrary = ({ selectedFiles, onSelectedFilesChange }: FilesLibraryProps) => {
  const { data: files = [], isLoading } = chatApi.useListFiles();
  const { mutate: uploadFile, isPending: isUploading } = chatApi.useUploadFile();
  const { mutate: deleteFile } = chatApi.useDeleteFile();

  const handleDrop = (files: File[]) => {
    files.forEach((file) => {
      uploadFile(file, {
        onSuccess: () => {
          notifications.show({
            title: 'Success',
            message: `File ${file.name} uploaded successfully`,
            color: 'green',
          });
        },
        onError: (error) => {
          notifications.show({
            title: 'Error',
            message: error.message || 'Failed to upload file',
            color: 'red',
          });
        },
      });
    });
  };

  const handleDelete = (fileName: string) => {
    deleteFile(fileName, {
      onSuccess: () => {
        notifications.show({
          title: 'Success',
          message: 'File deleted successfully',
          color: 'green',
        });
      },
      onError: (error) => {
        notifications.show({
          title: 'Error',
          message: error.message || 'Failed to delete file',
          color: 'red',
        });
      },
    });
  };

  return (
    <Paper w="30%" p="md">
      <Stack justify="space-between" h="100%">
        <Stack gap="xl">
          <Title order={3}>Files Library</Title>
          <Text size="sm" c="dimmed">
            Select files to chat about them.
          </Text>

          <Dropzone onDrop={handleDrop} multiple loading={isUploading} accept={[MIME_TYPES.docx, MIME_TYPES.pdf]}>
            <Text ta="center" size="sm">
              {isUploading ? 'Uploading...' : 'Drag files here or click to upload (PDF and DOCX only)'}
            </Text>
          </Dropzone>

          <ScrollArea mah="50vh" pr={20}>
            {isLoading ? (
              <Flex justify="center" p="md">
                <Loader size="sm" />
              </Flex>
            ) : files.length === 0 ? (
              <Text ta="center" size="sm" c="dimmed" p="md">
                No files uploaded yet
              </Text>
            ) : (
              <Stack gap={0}>
                {files.map((file) => (
                  <Group key={file.fileName} justify="space-between" px={0} py="xs">
                    <Checkbox
                      label={
                        <Text
                          size="sm"
                          style={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            maxWidth: file.status === FILE_STATUS.READY ? '160px' : '100px',
                          }}
                        >
                          {file.originalName}
                        </Text>
                      }
                      disabled={file.status !== FILE_STATUS.READY}
                      checked={selectedFiles.includes(file.fileName)}
                      onChange={(e) => {
                        if (e.currentTarget.checked) {
                          onSelectedFilesChange([...selectedFiles, file.fileName]);
                        } else {
                          onSelectedFilesChange(selectedFiles.filter((f) => f !== file.fileName));
                        }
                      }}
                    />

                    <Flex align="center" gap="xs">
                      <Text size="xs" c="dimmed">
                        {formatFileSize(file.size)}
                      </Text>

                      <Badge color={FILE_STATUS_COLORS[file.status]} size="sm">
                        {file.status}
                      </Badge>

                      <Button
                        variant="transparent"
                        color="red"
                        size="xs"
                        px={0}
                        onClick={() => handleDelete(file.fileName)}
                      >
                        <IconTrash size={16} />
                      </Button>
                    </Flex>
                  </Group>
                ))}
              </Stack>
            )}
          </ScrollArea>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default FilesLibrary;
