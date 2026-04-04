'use client'
import { useEffect } from 'react'

export default function ClientAlert() {
  useEffect(() => {
    alert('Order successfully placed!');
  }, []);
  return null;
}
