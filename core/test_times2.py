import unittest

from times2 import times_2


class Times(unittest.TestCase):
    def test_two(self):
        self.assertEqual(times_2(2), 4)
