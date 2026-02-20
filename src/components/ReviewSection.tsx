import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Review } from '../redux/product/productdetailType';

interface Props {
  rating: number;
  reviewCount: number;
  reviews: Review[];
  onWriteReview?: () => void;
}

const ReviewSection = ({
  rating,
  reviewCount,
  reviews,
  onWriteReview,
}: Props) => {
  const distribution = useMemo(() => {
    const map: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    reviews.forEach(r => {
      if (map[r.rating] !== undefined) {
        map[r.rating]++;
      }
    });
    return map;
  }, [reviews]);

  const getPercentage = (star: number) => {
    if (reviews.length === 0) return 0;
    return (distribution[star] / reviews.length) * 100;
  };

  const renderReviewItem = ({ item }: { item: Review }) => {
    const date = new Date(item.created_at).toDateString();

    return (
      <View style={styles.reviewCard}>
        <Text style={styles.stars}>{'⭐'.repeat(item.rating)}</Text>

        <Text style={styles.comment}>{item.comment}</Text>

        <Text style={styles.date}>{date}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.ratingContainer}>
        <View style={styles.leftColumn}>
          <Text style={styles.bigRating}>{rating.toFixed(1)}</Text>
          <Text style={styles.outOf}>OUT OF 5</Text>
          <Text style={styles.totalReviews}>{reviewCount} ratings</Text>
        </View>

        <View style={styles.rightColumn}>
          {[5, 4, 3, 2, 1].map(star => (
            <View key={star} style={styles.barRow}>
              <Text style={styles.barLabel}>{star}</Text>

              <View style={styles.barBackground}>
                <View
                  style={[styles.barFill, { width: `${getPercentage(star)}%` }]}
                />
              </View>

              <Text style={styles.barPercent}>
                {getPercentage(star).toFixed(0)}%
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.reviewHeader}>
        <Text style={styles.reviewTitle}>{reviewCount} Reviews</Text>

        <Pressable onPress={onWriteReview}>
          <Text style={styles.writeReview}>WRITE A REVIEW</Text>
        </Pressable>
      </View>

      <FlatList
        data={reviews}
        keyExtractor={item => item.id.toString()}
        renderItem={renderReviewItem}
        scrollEnabled={false}
      />
    </View>
  );
};

export default ReviewSection;

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    paddingHorizontal: 15,
  },

  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  leftColumn: {
    width: 110,
    paddingLeft: 20,
  },

  bigRating: {
    fontSize: 40,
    fontWeight: '700',
  },

  outOf: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },

  totalReviews: {
    marginTop: 6,
    fontSize: 13,
    color: '#444',
  },

  rightColumn: {
    flex: 1,
    marginLeft: 10,
  },

  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  barLabel: {
    width: 15,
    fontSize: 12,
  },

  barBackground: {
    flex: 1,
    height: 8,
    backgroundColor: '#eee',
    borderRadius: 5,
    marginHorizontal: 8,
  },

  barFill: {
    height: 8,
    backgroundColor: '#f4a622',
    borderRadius: 5,
  },

  barPercent: {
    width: 35,
    textAlign: 'right',
    fontSize: 12,
  },

  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },

  reviewTitle: {
    fontSize: 16,
    fontWeight: '600',
  },

  writeReview: {
    fontSize: 13,
    color: '#2f80ed',
    fontWeight: '600',
  },

  reviewCard: {
    borderBottomWidth: 1,
    borderColor: '#eee',
    paddingVertical: 19,
    paddingLeft: 20,
  },

  stars: {
    fontSize: 14,
    marginBottom: 6,
  },

  comment: {
    fontSize: 14,
    marginBottom: 4,
    lineHeight: 20,
  },

  date: {
    fontSize: 12,
    color: '#888',
  },
});
