import unittest

from times3 import times_3


class Times(unittest.TestCase):
    def test_two(self):
        self.assertEqual(times_3(2), 6)
