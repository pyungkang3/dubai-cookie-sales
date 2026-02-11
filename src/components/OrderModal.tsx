'use client';

import { Modal, TextInput, Select, Textarea, Button, Stack, Title, Text } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useState } from 'react';

interface OrderModalProps {
  opened: boolean;
  onClose: () => void;
  initialProduct?: string;
}

const LUXURY_PRODUCTS = [
  '화이트 솔티 두바이',
  '다크 초코 크런치 두바이',
  '오리지널 피스타치오 두바이',
  '클래식 두바이',
  '다크 초코 두바이'
];

export function OrderModal({ opened, onClose, initialProduct }: OrderModalProps) {
  const [loading, setLoading] = useState(false);

  const form = useForm({
    initialValues: {
      name: '',
      phone: '',
      product: initialProduct || LUXURY_PRODUCTS[0],
      address: '',
      message: '',
    },
    validate: {
      name: (value) => (value.length < 2 ? '이름을 정확히 입력해주세요' : null),
      phone: (value) => (/^\d{2,3}-\d{3,4}-\d{4}$/.test(value) ? null : '올바른 연락처 형식이 아닙니다 (예: 010-1234-5678)'),
      address: (value) => (value.length < 5 ? '배송지를 상세히 입력해주세요' : null),
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    setLoading(true);
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const result = await response.json();
      if (result.success) {
        alert('주문이 완료되었습니다! 프리미엄 두바이크런치를 기대해주세요.');
        form.reset();
        onClose();
      } else {
        alert(`주문 실패: ${result.error}`);
      }
    } catch (error) {
      alert('서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal 
      opened={opened} 
      onClose={onClose} 
      title={<Title order={3} className="font-black tracking-tighter">PREMIUM ORDER</Title>}
      centered
      radius="25px"
      size="md"
      overlayProps={{
        backgroundOpacity: 0.6,
        blur: 5,
      }}
      padding="xl"
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="lg">
           <div className="mb-4">
              <Text size="xs" c="dimmed" fw={800} tt="uppercase" lts="0.2em">Shipping Information</Text>
           </div>
          
          <TextInput
            label="이름"
            placeholder="성함을 입력하세요"
            required
            size="md"
            radius="md"
            {...form.getInputProps('name')}
          />
          
          <TextInput
            label="연락처"
            placeholder="010-0000-0000"
            required
            size="md"
            radius="md"
            {...form.getInputProps('phone')}
          />
          
          <Select
            label="주문 상품"
            data={LUXURY_PRODUCTS}
            required
            size="md"
            radius="md"
            {...form.getInputProps('product')}
          />
          
          <TextInput
            label="배송지 주소"
            placeholder="상세 주소를 입력하세요"
            required
            size="md"
            radius="md"
            {...form.getInputProps('address')}
          />
          
          <Textarea
            label="메시지 (선택)"
            placeholder="요청사항을 남겨주세요"
            size="md"
            radius="md"
            minRows={3}
            {...form.getInputProps('message')}
          />
          
          <Button 
            type="submit" 
            fullWidth 
            size="xl" 
            radius="full" 
            mt="xl" 
            className="bg-[#A38A4E] hover:bg-[#8D753D] font-black tracking-widest uppercase transition-all shadow-lg shadow-[#A38A4E]/20"
            loading={loading}
          >
            ORDER NOW
          </Button>
        </Stack>
      </form>
    </Modal>
  );
}
