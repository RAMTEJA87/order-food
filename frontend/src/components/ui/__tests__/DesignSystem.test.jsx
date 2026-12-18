import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import i18n from '../../../i18n';
import {
  DietDot,
  Drawer,
  FoodCard,
  Input,
  Modal,
} from '../index';
import StyleGuidePage from '../../../pages/StyleGuidePage';

const BIRYANI_ITEM = {
  id: 'biryani-1',
  nameEn: 'Chicken Dum Biryani',
  nameTe: 'చికెన్ దమ్ బిర్యానీ',
  descriptionEn: 'Hyderabadi dum biryani',
  descriptionTe: 'హైదరాబాదీ దమ్ బిర్యానీ',
  dietType: 'NON_VEG',
  supportsSpiceLevel: true,
  isAvailable: true,
  isPopular: true,
  variants: [
    { id: 'half', labelEn: 'Half', labelTe: 'హాఫ్', pricePaise: 16000, isDefault: true },
    { id: 'full', labelEn: 'Full', labelTe: 'ఫుల్', pricePaise: 22000, isDefault: false },
  ],
};

const NULL_PRICE_ITEM = {
  id: 'chilli-mutton',
  nameEn: 'Chilli Mutton',
  nameTe: 'చిల్లీ మటన్',
  dietType: 'NON_VEG',
  basePricePaise: null,
  isAvailable: false,
  needsOwnerReview: true,
  variants: [],
};

describe('Design System Components', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('switches variants on FoodCard and passes selected variant to onAdd', () => {
    const onAdd = vi.fn();
    render(<FoodCard item={BIRYANI_ITEM} onAdd={onAdd} />);

    expect(screen.getByTestId('food-card-price')).toHaveTextContent('₹160');
    fireEvent.click(screen.getByRole('button', { name: /Full/i }));
    expect(screen.getByTestId('food-card-price')).toHaveTextContent('₹220');

    fireEvent.click(screen.getByRole('button', { name: /^Add$/i }));
    expect(onAdd).toHaveBeenCalledWith(BIRYANI_ITEM, BIRYANI_ITEM.variants[1]);
  });

  it('never renders ₹0 and disables ordering for null-price unavailable items', () => {
    const onAdd = vi.fn();
    render(<FoodCard item={NULL_PRICE_ITEM} onAdd={onAdd} />);

    expect(screen.queryByText(/₹0/)).not.toBeInTheDocument();
    expect(screen.getByText('Price unavailable')).toBeInTheDocument();
    const button = screen.getByRole('button', { name: /Currently Unavailable/i });
    expect(button).toBeDisabled();
  });

  it('renders Telugu item names and labels when language is te', async () => {
    await i18n.changeLanguage('te');
    render(<FoodCard item={BIRYANI_ITEM} onAdd={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'చికెన్ దమ్ బిర్యానీ' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /హాఫ్/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /ఫుల్/ })).toBeInTheDocument();
  });

  it('renders Indian diet markers with accessible labels', () => {
    render(
      <div>
        <DietDot dietType="VEG" showLabel />
        <DietDot dietType="NON_VEG" showLabel />
        <DietDot dietType="EGG" showLabel />
      </div>
    );

    expect(screen.getByText('Veg')).toBeInTheDocument();
    expect(screen.getByText('Non-Veg')).toBeInTheDocument();
    expect(screen.getByText('Egg')).toBeInTheDocument();
  });

  it('connects Input label and accessible error message', () => {
    render(<Input label="Table Number" error="Table is required" />);
    const input = screen.getByLabelText('Table Number');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Table is required');
  });

  it('opens and closes Modal and Drawer cleanly', () => {
    const onCloseModal = vi.fn();
    const onCloseDrawer = vi.fn();
    render(
      <>
        <Modal isOpen title="Test Modal" onClose={onCloseModal}>
          Modal Body
        </Modal>
        <Drawer isOpen title="Test Drawer" onClose={onCloseDrawer}>
          Drawer Body
        </Drawer>
      </>
    );

    expect(screen.getByText('Modal Body')).toBeInTheDocument();
    expect(screen.getByText('Drawer Body')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onCloseModal).toHaveBeenCalledTimes(1);
    expect(onCloseDrawer).toHaveBeenCalledTimes(1);
  });

  it('renders StyleGuidePage and toggles between English and Telugu', () => {
    render(
      <MemoryRouter>
        <StyleGuidePage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: 'Smart Dhaba Design System' })
    ).toBeInTheDocument();

    const teButtons = screen.getAllByRole('button', { name: 'తెలుగు' });
    fireEvent.click(teButtons[0]);

    expect(
      screen.getByRole('heading', { name: 'స్మార్ట్ దాబా డిజైన్ సిస్టమ్' })
    ).toBeInTheDocument();
  });
});
