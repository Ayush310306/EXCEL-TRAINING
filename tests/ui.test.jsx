// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import App from '../src/App.jsx';

describe('Meal-planning trainer UI',()=>{
 it('shows the three customer-focused modules',()=>{
  render(<App/>);
  expect(screen.getByText('Master Excel Through Practical Learning.')).toBeTruthy();
  expect(screen.getByText('Meal-Planning Formulas & Functions')).toBeTruthy();
  expect(screen.getByText('Customer Workbook & Multi-Sheet Operations')).toBeTruthy();
  expect(screen.getByText('Meal Data Tools, Features & Shortcuts')).toBeTruthy();
 });
 it('opens the customer workbook without legacy business tabs',()=>{
  render(<App/>);
  fireEvent.click(screen.getAllByText('Start Learning')[1]);
  expect(screen.getByText('Customer Master')).toBeTruthy();
  expect(screen.getByText('Meal Details')).toBeTruthy();
  expect(screen.getByText('Nutrition')).toBeTruthy();
  expect(screen.queryByText('Employees')).toBeNull();
  expect(screen.queryByText('Products')).toBeNull();
  expect(screen.queryByText('Sales')).toBeNull();
 });
});
