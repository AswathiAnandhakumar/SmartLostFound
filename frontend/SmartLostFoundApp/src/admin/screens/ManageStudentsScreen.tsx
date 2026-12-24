import React, {useEffect, useState} from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

import {
  getColleges,
  getDepartments,
  getSemesters,
  getStudents,
  AdminStudent,
} from '../../services/adminStudentService';

const ManageStudentsScreen = ({route, navigation}: any) => {
  const token = route.params?.token;

  const [colleges, setColleges] = useState<string[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);
  const [semesters, setSemesters] = useState<string[]>([]);
  const [students, setStudents] = useState<AdminStudent[]>([]);

  const [selectedCollege, setSelectedCollege] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');

  const [level, setLevel] = useState('COLLEGE');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadColleges();
  }, []);

  const loadColleges = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getColleges(token);
      setColleges(data);
    } catch {
      setError('Unable to load colleges. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectCollege = async (college: string) => {
    try {
      setLoading(true);
      setError('');
      setSelectedCollege(college);

      const data = await getDepartments(token, college);

      setDepartments(data);
      setLevel('DEPARTMENT');
    } catch {
      setError('Unable to load departments.');
    } finally {
      setLoading(false);
    }
  };

  const selectDepartment = async (department: string) => {
    try {
      setLoading(true);
      setError('');
      setSelectedDepartment(department);

      const data = await getSemesters(
        token,
        selectedCollege,
        department,
      );

      setSemesters(data);
      setLevel('SEMESTER');
    } catch {
      setError('Unable to load semesters.');
    } finally {
      setLoading(false);
    }
  };

  const selectSemester = async (semester: string) => {
    try {
      setLoading(true);
      setError('');
      setSelectedSemester(semester);

      const data = await getStudents(
        token,
        selectedCollege,
        selectedDepartment,
        semester,
      );

      setStudents(data);
      setLevel('STUDENTS');
    } catch {
      setError('Unable to load students.');
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    if (level === 'STUDENTS') {
      setLevel('SEMESTER');
    } else if (level === 'SEMESTER') {
      setLevel('DEPARTMENT');
    } else if (level === 'DEPARTMENT') {
      setLevel('COLLEGE');
    } else {
      navigation.goBack();
    }

    setError('');
  };

  const getTitle = () => {
    switch (level) {
      case 'COLLEGE':
        return 'Select College';
      case 'DEPARTMENT':
        return 'Select Department';
      case 'SEMESTER':
        return 'Select Semester';
      default:
        return 'Registered Students';
    }
  };

  const renderItem = ({item}: any) => {
    if (level === 'COLLEGE') {
      return (
        <TouchableOpacity
          style={styles.card}
          onPress={() => selectCollege(item)}>
          <Text style={styles.cardTitle}>{item}</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      );
    }

    if (level === 'DEPARTMENT') {
      return (
        <TouchableOpacity
          style={styles.card}
          onPress={() => selectDepartment(item)}>
          <Text style={styles.cardTitle}>{item}</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      );
    }

    if (level === 'SEMESTER') {
      return (
        <TouchableOpacity
          style={styles.card}
          onPress={() => selectSemester(item)}>
          <Text style={styles.cardTitle}>{item}</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      );
    }

    const student = item as AdminStudent;

    return (
      <View style={styles.studentCard}>
        <Text style={styles.studentName}>{student.name}</Text>
        <Text style={styles.studentDetail}>{student.email}</Text>
        <Text style={styles.studentDetail}>{student.phone || 'No phone number'}</Text>
        <Text style={styles.studentDetail}>
          {student.college} • {student.department} • {student.semester}
        </Text>
      </View>
    );
  };

  const currentData =
    level === 'COLLEGE'
      ? colleges
      : level === 'DEPARTMENT'
      ? departments
      : level === 'SEMESTER'
      ? semesters
      : students;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={goBack}>
          <Text style={styles.backButton}>‹ Back</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Manage Students</Text>

        <Text style={styles.headerSubtitle}>{getTitle()}</Text>
      </View>

      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>
          {selectedCollege || 'Colleges'}
          {selectedDepartment ? `  ›  ${selectedDepartment}` : ''}
          {selectedSemester ? `  ›  ${selectedSemester}` : ''}
        </Text>
      </View>

        {loading ? (
  <ActivityIndicator
    size="large"
    color="#1557D5"
    style={styles.loader}
  />
) : error ? (
  <View style={styles.emptyContainer}>
    <Text style={styles.emptyText}>{error}</Text>
    <TouchableOpacity
      style={styles.retryButton}
      onPress={() => {
        if (level === 'COLLEGE') {
          loadColleges();
        } else if (level === 'DEPARTMENT') {
          selectCollege(selectedCollege);
        } else if (level === 'SEMESTER') {
          selectDepartment(selectedDepartment);
        } else {
          selectSemester(selectedSemester);
        }
      }}>
      <Text style={styles.retryText}>Retry</Text>
    </TouchableOpacity>
  </View>
) : currentData.length === 0 ? (
  <View style={styles.emptyContainer}>
    <Text style={styles.emptyText}>
      No {level === 'STUDENTS' ? 'students' : level.toLowerCase() + 's'} found.
    </Text>
  </View>
) : level === 'STUDENTS' ? (
  <FlatList<AdminStudent>
    data={students}
    keyExtractor={item => item.id}
    renderItem={renderItem}
    contentContainerStyle={styles.list}
  />
) : (
  <FlatList<string>
    data={currentData as string[]}
    keyExtractor={(item, index) => `${item}-${index}`}
    renderItem={renderItem}
    contentContainerStyle={styles.list}
  />
)}
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },

  header: {
    backgroundColor: '#102442',
    paddingHorizontal: 20,
    paddingTop: 45,
    paddingBottom: 22,
  },

  backButton: {
    color: '#8DB7FF',
    fontSize: 15,
    marginBottom: 15,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    color: '#B8C5D6',
    fontSize: 13,
    marginTop: 6,
  },

  breadcrumb: {
    backgroundColor: '#EAF1FF',
    padding: 14,
  },

  breadcrumbText: {
    color: '#1557D5',
    fontSize: 12,
    fontWeight: '600',
  },

  list: {
    padding: 16,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 19,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },

  cardTitle: {
    color: '#102442',
    fontSize: 16,
    fontWeight: '600',
  },

  arrow: {
    color: '#1557D5',
    fontSize: 25,
  },

  studentCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },

  studentName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#102442',
    marginBottom: 7,
  },

  studentDetail: {
    fontSize: 13,
    color: '#666666',
    marginTop: 4,
  },

  loader: {
    marginTop: 60,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  emptyText: {
    color: '#777777',
    fontSize: 15,
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: '#1557D5',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 15,
  },

  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default ManageStudentsScreen;